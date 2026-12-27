import { askAI } from './ai.js'
import { ingredientList, namesOtherFood } from './foods.js'
import { dishesFor } from './menu.js'

const DISHES = 3
// Extra ideas leave room to drop the ones that don't fit.
const IDEAS = 8

function ideasPrompt(ingredients) {
  return `Someone has these ingredients: ${ingredients.join(', ')}.
Suggest ${IDEAS} dishes they could cook. Each must be a real, traditional dish that has its own English Wikipedia article, and each must come from a different country. Don't invent or adapt dishes.
A dish must not need a main ingredient they don't have. Oil, water, salt, sugar and common spices are fine. They don't have to use everything.
Only use a traditional dish's name if it can really be made with these ingredients. Sinigang, for example, needs something sour.
Reply only with ${IDEAS} lines in this format, with no notes, brackets or asterisks:
Recipe title that includes the dish's name, five words at most | Exact title of the Wikipedia article | Cuisine, one word
For someone with beef, potatoes and tomatoes, one line could be:
Beef and Potato Goulash | Goulash | Hungarian`
}

function recipePrompt(ingredients, { title, cuisine, foods }) {
  return `Write a home-style recipe for ${title}${cuisine && ` (${cuisine})`}.
The person has: ${ingredients.join(', ')}. Use nothing else, except oil, water, salt, sugar and common spices.
Leave out anything that doesn't belong in the traditional dish.${foods ? ` It should include: ${foods.join(', ')}.` : ''}
Reply only in Markdown, in exactly this format:
# ${title}
One short sentence about the dish
## Ingredients
A bulleted list. Each item is only an amount and a name, such as "1/2 cup soy sauce", without brackets
## Directions
A numbered list of short steps`
}

/** The AI sometimes adds a note, as in "Jajangmyeon (adapted)", which matches no article. */
function readDishName(text) {
  const name = text.replace(/\s*\(.*$/, '').replace(/^["“]|["”]$/g, '').trim()
  return /^none$/i.test(name) ? '' : name
}

/** Reads the suggested dishes, skipping lines that aren't in the format we asked for. */
export function readIdeas(text) {
  const ideas = text
    .split('\n')
    .map((line) => line.replace(/^\s*(?:[-*•]|\d+[.)])\s+/, '').replace(/[*#`]/g, '').split('|').map((part) => part.trim()))
    .filter((parts) => parts.length >= 3 && parts[0] && !/^[-: ]+$/.test(parts[0]) && !/^recipe title/i.test(parts[0]))
    .map(([title, dish, cuisine]) => ({ title, dish: readDishName(dish), cuisine }))
  return ideas.filter(
    ({ title }, index) => ideas.findIndex((other) => other.title.toLowerCase() === title.toLowerCase()) === index,
  )
}

/** Puts one dish of each cuisine first, so the choices are as varied as possible. */
function variedFirst(ideas) {
  const isFirstOfCuisine = ({ cuisine }, index) =>
    ideas.findIndex((other) => other.cuisine.toLowerCase() === cuisine.toLowerCase()) === index
  const varied = ideas.filter(isFirstOfCuisine)
  return [...varied, ...ideas.filter((idea) => !varied.includes(idea))]
}

/** Picks dishes from the menu. The AI only suggests some when too few fit the ingredients. */
export async function chooseDishes(ingredients, ask = askAI) {
  const fromMenu = variedFirst(dishesFor(ingredients)).slice(0, DISHES)
  if (fromMenu.length === DISHES) return fromMenu

  try {
    const bag = ingredients.join(', ')
    const ideas = readIdeas(await ask(ideasPrompt(ingredients), { maxTokens: 400, timeout: 20000 })).filter(
      ({ title, dish }) =>
        !namesOtherFood(`${title} ${dish}`, bag) &&
        !fromMenu.some((item) => item.title.toLowerCase() === title.toLowerCase()),
    )
    return [...fromMenu, ...variedFirst(ideas)].slice(0, DISHES)
  } catch (err) {
    if (fromMenu.length === 0) throw err
    return fromMenu
  }
}

/** Chooses a few dishes, then has the AI write their recipes at the same time. One failure doesn't stop the others. */
export async function writeRecipes(ingredients, ask = askAI) {
  const ideas = await chooseDishes(ingredients, ask)
  const answers = await Promise.allSettled(
    ideas.map((idea) => ask(recipePrompt(ingredients, idea), { maxTokens: 1200, timeout: 45000 })),
  )
  const recipes = ideas
    .map((idea, index) => ({ ...idea, recipe: answers[index].value?.trim() }))
    .filter(({ recipe }) => recipe)
  if (recipes.length === 0) {
    throw answers.find(({ reason }) => reason)?.reason ?? new Error('The AI suggested no dishes')
  }
  // Leave out a recipe that needs food the person doesn't have, unless that's all there is.
  const bag = ingredients.join(', ')
  const cookable = recipes.filter(({ recipe }) => !namesOtherFood(ingredientList(recipe).replace(/\([^)]*\)/g, ''), bag))
  return cookable.length > 0 ? cookable : recipes
}
