// Foods people notice on a plate, and avoid for allergies, faith or taste. Each line is one food.
const FOODS = [
  /shrimp|prawn|hipon|camaron/,
  /\bfish(?:es)?\b|\bisda\b|bangus|milkfish|tilapia|salmon|\btuna\b|\bcod\b|sardine|anchov/,
  /\bcrabs?\b|lobster/,
  /squid|octopus|calamari/,
  /mussel|\bclams?\b|oyster|scallop|seafood/,
  /chicken|manok|poultry/,
  /\bpork\b|baboy|liempo|bacon|\bham\b|sausage|chorizo|longgani[sz]a/,
  /\bbeef\b|\bbaka\b|\bsteak\b|\bveal\b/,
  /\blamb\b|mutton|\bgoat\b/,
  /\bduck\b|turkey/,
  /\beggs?\b|itlog|omelet/,
  /\btofu\b|tokwa/,
  /noodle|pasta|spaghetti|macaroni|pancit|bihon|canton/,
  /mushroom|kabute/,
  /cheese|\bkeso\b/,
  /\bolives?\b/,
  /broccoli/,
  /\bcorn\b|\bmais\b/,
  /\bpeas?\b/,
  /\bbeans?\b/,
  /avocado/,
  /pineapple|pinya/,
]
// "Fish sauce" puts no fish on the plate, and "egg noodles" are noodles.
const NOT_THAT_FOOD =
  /\b(?:fish|oyster|shrimp|chicken|beef|pork|mushroom)[ -]+(?:sauce|paste|stock|broth|bouillon|cubes?|powder)\b|\begg(?= noodle)|\bolive oil\b/g

function foodsIn(text) {
  const words = text.toLowerCase().replace(NOT_THAT_FOOD, '')
  return FOODS.filter((food) => food.test(words))
}

/** Whether some text names a food that the ingredients don't have. */
export function namesOtherFood(text, ingredients) {
  const allowed = foodsIn(ingredients)
  return foodsIn(text).some((food) => !allowed.includes(food))
}

/** The "Ingredients" part of a recipe. */
export function ingredientList(recipe) {
  return recipe.match(/^##\s*Ingredients.*\n([\s\S]*?)(?=^##\s|(?![\s\S]))/im)?.[1].trim() ?? ''
}

// Words that many dishes share, so they don't tell which dish it is.
const COMMON_WORDS = /^(?:pasta|rice|soup|stew|salad|noodles?|fried|stir|chicken|pork|beef|egg|fish|with|and|alla|dish|style)$/

const wordsOf = (text) => text.toLowerCase().normalize('NFD').replace(/[^a-z\s-]/g, '').split(/[\s-]+/).filter((word) => word.length > 2)

/** Whether a recipe's title really names the dish, so a tomato pasta can't borrow a puttanesca photo. */
export function titleNamesDish(title, dish) {
  const inTitle = wordsOf(title)
  const inDish = wordsOf(dish)
  const telling = inDish.filter((word) => !COMMON_WORDS.test(word))
  // Comparing the first letters allows for spellings such as "shakshuka" and "shakshouka".
  const isInTitle = (word) => inTitle.some((other) => other.slice(0, 4) === word.slice(0, 4))
  return inDish.length > 0 && (telling.length > 0 ? telling.some(isInTitle) : inDish.every(isInTitle))
}
