import axios from 'axios'

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'
// It can read text and look at photos.
const MODEL = 'mistralai/ministral-14b-2512'

/** Sends one message to the AI and returns its answer. The content is text, or text with a photo. */
export async function askAI(content, { maxTokens, timeout }) {
  const response = await axios.post(
    OPENROUTER_URL,
    { model: MODEL, max_tokens: maxTokens, messages: [{ role: 'user', content }] },
    { headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}` }, timeout },
  )
  return response.data.choices[0].message.content
}
