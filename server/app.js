import { fileURLToPath } from 'node:url'
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import helmet from 'helmet'
import { findDishPhotos } from './dishPhoto.js'
import { readIngredients } from './ingredients.js'
import { writeRecipes } from './recipe.js'

const BUILT_PAGE = fileURLToPath(new URL('../dist', import.meta.url))
const MINUTE = 60 * 1000

/** Limits protect the OpenRouter credit. They reset when the server restarts. */
function limit(windowMs, max, error, options) {
  return rateLimit({
    windowMs,
    limit: max,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error },
    ...options,
  })
}

/** Builds the server. Tests pass their own functions, so they never spend credit. */
export function createApp({ getRecipes = writeRecipes, getPhotos = findDishPhotos } = {}) {
  const app = express()
  // Render puts a proxy in front of the app, so the visitor's address is in a header.
  if (process.env.RENDER) app.set('trust proxy', 1)

  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        'font-src': ["'self'", 'https://fonts.gstatic.com'],
        'img-src': ["'self'", 'data:', 'https://*.wikimedia.org'],
        'style-src': ["'self'", 'https://fonts.googleapis.com'],
        'upgrade-insecure-requests': null,
      },
    },
  }))

  // For Render and UptimeRobot. It never calls the AI, so checking it is free.
  app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

  app.post(
    '/api/recipe',
    express.json({ limit: '10kb' }),
    (req, res, next) => {
      const { ingredients, error } = readIngredients(req.body)
      if (error) return res.status(400).json({ error })
      req.ingredients = ingredients
      next()
    },
    limit(10 * MINUTE, 10, 'That’s a lot of recipes. Please try again in a few minutes.'),
    limit(24 * 60 * MINUTE, 100, 'Ulam has reached its recipe limit for today. Please come back tomorrow.', {
      keyGenerator: () => 'everyone',
    }),
    async (req, res) => {
      try {
        const recipes = await getRecipes(req.ingredients)
        const photos = await getPhotos(recipes)
        res.json({
          recipes: recipes.map(({ recipe, cuisine }, index) => ({ recipe, cuisine, photo: photos[index] })),
        })
      } catch (err) {
        console.error('Recipe failed:', err.response?.data ?? err.message)
        res.status(502).json({ error: 'The recipes didn’t come through. Please try again.' })
      }
    },
  )

  app.use(express.static(BUILT_PAGE))

  app.use((req, res) => res.status(404).json({ error: 'Not found' }))
  // Express needs all four parameters to treat this as the error handler.
  app.use((err, req, res, _next) => {
    res.status(err.status ?? 500).json({ error: 'That request couldn’t be read.' })
  })

  return app
}
