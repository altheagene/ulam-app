import axios from 'axios'
import { findDishPage } from './dishes.js'
import { ingredientList, namesOtherFood, titleNamesDish } from './foods.js'
import { MENU } from './menu.js'
import { photoShowsRecipe } from './photoMatch.js'

// Finds a photo of a dish on Wikipedia, with the credit its licence asks for.
// Only photos under a free licence are used, and only when they match the recipe.

const WIKIPEDIA = 'https://en.wikipedia.org/w/api.php'
const COMMONS = 'https://commons.wikimedia.org/w/api.php'
const FOOD = /dish|food|pancake|marinade|pasta|pizza|sandwich|omelette|casserole|stir-fry|breakfast|appetizer|meal|recipe|risotto|kebab|pie|wrap|soup|stew|cuisine|noodle|rice|omelet|salad|bread|dessert|curry|meat|seafood|snack|cook|sauce|fritter|fried|grilled|roast|porridge|dumpling|roll|pastry|egg|pork|beef|chicken|vegetable/i

// Wikipedia allows an app that doesn't say who runs it only 10 requests a minute, so all the
// dishes are asked about together, and past answers are remembered.
const mainPhotos = new Map()
const otherPhotos = new Map()
const MOST_OTHERS = 3

async function ask(url, params) {
  const response = await axios.get(url, {
    params: { action: 'query', format: 'json', formatversion: 2, ...params },
    headers: { 'User-Agent': 'UlamRecipeApp/1.0' },
    timeout: 5000,
  })
  return response.data.query ?? {}
}

function plainText(html = '') {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

async function askCommons(which) {
  const { pages = [] } = await ask(COMMONS, {
    ...which,
    prop: 'imageinfo',
    iiprop: 'url|extmetadata',
    iiurlwidth: 960,
    iiextmetadatafilter: 'Artist|LicenseShortName|LicenseUrl|ImageDescription|Categories',
  })
  return pages.sort((a, b) => (a.index ?? 0) - (b.index ?? 0))
}

function readPhoto(file, dish) {
  const info = file.imageinfo?.[0]
  const about = info?.extmetadata
  const license = plainText(about?.LicenseShortName?.value)
  if (!info?.thumburl || !license) return null
  return {
    // What its owner wrote about the photo. It's checked, but not sent to the page.
    words: [file.title, plainText(about.ImageDescription?.value), about.Categories?.value].join(' '),
    photo: {
      dish,
      url: info.thumburl,
      source: info.descriptionurl,
      author: plainText(about.Artist?.value).slice(0, 80) || 'Unknown author',
      license,
      licenseUrl: about.LicenseUrl?.value ?? null,
    },
  }
}

const menuDishes = new Set(MENU.map(({ dish }) => dish))
const withoutNote = (title) => title.replace(/\s*\(.*\)$/, '')

/** Finds the photo in each dish's article, for every dish not looked up before. */
async function lookUpMainPhotos(dishes) {
  const missing = [...new Set(dishes)].filter((dish) => !mainPhotos.has(dish))
  if (missing.length === 0) return

  const { pages = [], normalized = [], redirects = [] } = await ask(WIKIPEDIA, {
    titles: missing.join('|'),
    redirects: 1,
    prop: 'pageimages|description',
    piprop: 'name',
    pilicense: 'free',
  })
  const follow = (list, title) => list.find(({ from }) => from === title)?.to ?? title
  const articles = missing.map((dish) => {
    const title = follow(redirects, follow(normalized, dish))
    const page = pages.find((item) => item.title === title)
    const file = page?.pageimage && `File:${page.pageimage.replace(/_/g, ' ')}`
    // The description check stops a dish name from bringing back a place or a person.
    const isFood = FOOD.test(page?.description ?? '')
    // The menu's names are known to be dishes, so they can be searched for without an article.
    if (menuDishes.has(dish)) return { name: withoutNote(dish), file: isFood ? file : null }
    return isFood ? { name: withoutNote(title), file } : null
  })

  const titles = articles.map((article) => article?.file).filter(Boolean)
  const files = titles.length > 0 ? await askCommons({ titles: titles.join('|') }) : []
  missing.forEach((dish, index) => {
    const article = articles[index]
    const file = article?.file && files.find(({ title }) => title === article.file)
    mainPhotos.set(dish, article && { name: article.name, photo: file ? readPhoto(file, article.name) : null })
  })
}

/** More photos with the dish in their file name, for when the main one doesn't match. */
async function lookUpOtherPhotos(name) {
  if (!otherPhotos.has(name)) {
    const files = await askCommons({
      generator: 'search',
      gsrnamespace: 6,
      gsrlimit: MOST_OTHERS + 1,
      gsrsearch: `intitle:"${name.replace(/"/g, '')}" filemime:image/jpeg`,
    })
    otherPhotos.set(name, files.map((file) => readPhoto(file, name)).filter(Boolean))
  }
  return otherPhotos.get(name)
}

async function firstMatch(photos, title, ingredients, isMatch) {
  const likely = photos.filter(({ words }) => !namesOtherFood(words, ingredients))
  const checks = await Promise.allSettled(
    // A smaller copy is enough for checking.
    likely.map(({ photo }) => isMatch(photo.url.replace('/960px-', '/500px-'), { title, ingredients })),
  )
  return likely.find((_, index) => checks[index].value === true)?.photo ?? null
}

async function findPhoto({ title, recipe, onMenu }, page, isMatch) {
  const main = page && mainPhotos.get(page)
  const ingredients = ingredientList(recipe)
  if (!main || !ingredients || !(onMenu || titleNamesDish(title, main.name))) return null

  const photo = main.photo && (await firstMatch([main.photo], title, ingredients, isMatch))
  if (photo) return photo
  const others = (await lookUpOtherPhotos(main.name)).filter((other) => other.photo.source !== main.photo?.photo.source)
  return firstMatch(others.slice(0, MOST_OTHERS), title, ingredients, isMatch)
}

/**
 * Returns a photo or null for each recipe. No photo is better than a wrong one, and a missing
 * photo must never stop a recipe.
 */
export async function findDishPhotos(recipes, isMatch = photoShowsRecipe) {
  const dishes = recipes.map(findDishPage)
  try {
    await lookUpMainPhotos(dishes.filter(Boolean))
  } catch (err) {
    console.error('Photo lookup failed:', err.message)
    return recipes.map(() => null)
  }
  const photos = await Promise.allSettled(recipes.map((item, index) => findPhoto(item, dishes[index], isMatch)))
  return photos.map(({ value, reason }, index) => {
    if (reason) console.error('Photo lookup failed:', reason.message)
    else if (!value) console.log(`No matching photo for "${recipes[index].title}"`)
    return value ?? null
  })
}
