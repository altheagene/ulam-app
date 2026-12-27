import axios from 'axios'
import { askAI } from './ai.js'
import { namesOtherFood } from './foods.js'

/** Reads the AI's answer. Anything unclear counts as no. */
export function readMatch(answer, ingredients) {
  const seen = answer.match(/^[\s*]*Foods[\s*]*:(.*)$/im)?.[1]
  const matches = /^[\s*]*Match[\s*]*:[\s*]*yes\b/im.test(answer)
  return Boolean(matches && seen?.trim()) && !namesOtherFood(seen, ingredients)
}

/** Has the AI look at a photo, and says whether it could be a photo of this recipe. */
export async function photoShowsRecipe(photoUrl, { title, ingredients }) {
  const photo = await axios.get(photoUrl, {
    responseType: 'arraybuffer',
    headers: { 'User-Agent': 'UlamRecipeApp/1.0' },
    timeout: 8000,
  })
  const answer = await askAI(
    [
      {
        type: 'text',
        text: `This photo may be shown with a recipe for ${title}. The recipe uses only these ingredients:
${ingredients}

Look carefully at the photo and reply with exactly two lines:
Foods: every meat, seafood, egg, noodle, vegetable and topping you can see
Match: yes or no

Answer no if the photo shows any meat, seafood, egg, noodle, olive, cheese or large vegetable that isn't in the ingredients, if it looks like a different dish, or if it isn't cooked food ready to eat. Plain rice on the side and small garnishes are fine. If you aren't sure, answer no.`,
      },
      {
        type: 'image_url',
        image_url: { url: `data:${photo.headers['content-type']};base64,${Buffer.from(photo.data).toString('base64')}` },
      },
    ],
    { maxTokens: 120, timeout: 15000 },
  )
  return readMatch(answer, ingredients)
}
