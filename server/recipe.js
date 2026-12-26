import axios from 'axios'

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'
const MODEL = 'mistralai/ministral-8b-2512'

function buildPrompt(ingredients) {
  return `Create a recipe using the following ingredients: ${ingredients.join(', ')}.
Suggest a Filipino home-style dish if the ingredients suit one.
You don't have to use every ingredient. Leave out any that don't belong in the dish.
Only use a traditional dish's name if the recipe is really made that way. Sinigang, for example, needs something sour.
Reply only in Markdown, in exactly this format:
Dish: the Wikipedia article name of the well-known dish this is, such as Sinigang, Tinola or Philippine adobo, or none
# Recipe title, five words at most, without brackets
One short sentence about the dish
## Ingredients
A bulleted list. Each item is only an amount and a name, such as "1/2 cup soy sauce", without brackets
## Directions
A numbered list of short steps`
}

/** Asks the AI for a recipe. Returns its title, its dish name and the recipe as Markdown. */
export async function writeRecipe(ingredients) {
  const response = await axios.post(
    OPENROUTER_URL,
    { model: MODEL, max_tokens: 1200, messages: [{ role: 'user', content: buildPrompt(ingredients) }] },
    { headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}` }, timeout: 45000 },
  )
  return readAnswer(response.data.choices[0].message.content)
}

/** Takes the "Dish: ..." line out of the AI's answer, and reads the recipe title. */
export function readAnswer(text) {
  const line = /^[ \t*_]*Dish[ \t*_]*:[ \t*_]*(.*?)[ \t*_.]*$/im
  const title = text.match(/^#\s+(.+)$/m)?.[1] ?? ''
  return { title, dish: text.match(line)?.[1] ?? '', recipe: text.replace(line, '').trim() }
}
