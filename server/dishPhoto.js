import axios from 'axios'
import { findDishPage } from './dishes.js'

// Finds a photo of a dish on Wikipedia, with the credit its licence asks for.
// Only photos under a free licence are used.

const WIKIPEDIA = 'https://en.wikipedia.org/w/api.php'
const COMMONS = 'https://commons.wikimedia.org/w/api.php'
const FOOD = /dish|food|soup|stew|cuisine|noodle|rice|omelet|salad|bread|dessert|curry|meat|seafood|snack|cook|sauce|fritter|fried|grilled|roast|porridge|dumpling|roll|pastry|egg|pork|beef|chicken|vegetable/i

// Remembers past answers, so the same dish is only looked up once.
const found = new Map()

async function ask(url, params) {
  const response = await axios.get(url, {
    params: { action: 'query', format: 'json', formatversion: 2, ...params },
    headers: { 'User-Agent': 'UlamRecipeApp/1.0' },
    timeout: 5000,
  })
  return response.data.query?.pages?.[0]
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

async function lookUp(dish) {
  const page = await ask(WIKIPEDIA, {
    titles: dish,
    redirects: 1,
    prop: 'pageimages|description',
    piprop: 'name',
    pilicense: 'free',
  })
  // The description check stops a dish name from bringing back a place or a person.
  if (!FOOD.test(page?.description ?? '')) return null

  // Some dishes have an article without a photo. Then use one with the dish in its file name.
  const which = page.pageimage
    ? { titles: `File:${page.pageimage}` }
    : {
        generator: 'search',
        gsrnamespace: 6,
        gsrlimit: 1,
        gsrsearch: `intitle:"${page.title.replace(/"/g, '')}" filemime:image/jpeg`,
      }
  const file = await ask(COMMONS, {
    ...which,
    prop: 'imageinfo',
    iiprop: 'url|extmetadata',
    iiurlwidth: 960,
    iiextmetadatafilter: 'Artist|LicenseShortName|LicenseUrl',
  })
  const info = file?.imageinfo?.[0]
  const license = plainText(info?.extmetadata?.LicenseShortName?.value)
  if (!info?.thumburl || !license) return null

  return {
    dish: page.title.replace(/\s*\(.*\)$/, ''),
    url: info.thumburl,
    source: info.descriptionurl,
    author: plainText(info.extmetadata.Artist?.value).slice(0, 80) || 'Unknown author',
    license,
    licenseUrl: info.extmetadata.LicenseUrl?.value ?? null,
  }
}

/** Returns the photo, or null. A missing photo must never stop a recipe. */
export async function findDishPhoto(title, dish) {
  const page = findDishPage(title, dish)
  if (!page) {
    console.log(`No photo for "${title}" (dish: "${dish}")`)
    return null
  }
  const key = page.toLowerCase()
  if (found.has(key)) return found.get(key)

  try {
    const photo = await lookUp(page)
    if (!photo) console.log(`No usable photo on the page "${page}"`)
    found.set(key, photo)
    return photo
  } catch (err) {
    console.error('Photo lookup failed:', err.message)
    return null
  }
}
