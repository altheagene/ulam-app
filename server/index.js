import { createApp } from './app.js'

const PORT = process.env.PORT || 3001

if (!process.env.OPENROUTER_API_KEY) {
  console.warn('OPENROUTER_API_KEY is missing, so recipes will not work. See server/.env.example.')
}

createApp().listen(PORT, () => console.log(`Ulam is running on port ${PORT}`))
