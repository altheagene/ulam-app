const FEWEST = 3
const MOST = 20
const LONGEST = 40

/** Checks what the page sent. Returns clean ingredients, or an error to show. */
export function readIngredients(body) {
  const list = body?.ingredients
  if (!Array.isArray(list) || list.some((item) => typeof item !== 'string')) {
    return { error: 'Please send a list of ingredients.' }
  }

  const ingredients = list.map((item) => item.replace(/\s+/g, ' ').trim()).filter(Boolean)
  if (ingredients.length < FEWEST) return { error: `Please add at least ${FEWEST} ingredients.` }
  if (ingredients.length > MOST) return { error: `Please use ${MOST} ingredients at most.` }
  if (ingredients.some((item) => item.length > LONGEST)) {
    return { error: `Please keep each ingredient under ${LONGEST} characters.` }
  }
  return { ingredients }
}
