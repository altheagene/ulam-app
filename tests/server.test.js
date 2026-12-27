import assert from 'node:assert/strict'
import test from 'node:test'
import { createApp } from '../server/app.js'

const BAG = ['Chicken', 'Garlic', 'Onion']

/** Starts the real server on a free port, with a pretend AI. */
async function start(t, options = {}) {
  const asked = []
  const app = createApp({
    getRecipes: async (ingredients) => {
      asked.push(ingredients)
      return [{ title: 'Adobo', dish: '', cuisine: 'Filipino', recipe: '# Adobo' }]
    },
    getPhotos: async () => [null],
    ...options,
  })
  const server = app.listen(0)
  await new Promise((resolve) => server.once('listening', resolve))
  t.after(() => server.close())

  const address = `http://localhost:${server.address().port}`
  const cook = (body) => fetch(`${address}/api/recipe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
  return { address, asked, cook }
}

test('the health check answers without asking the AI', async (t) => {
  const { address, asked } = await start(t)
  assert.equal((await fetch(`${address}/api/health`)).status, 200)
  assert.equal((await fetch(`${address}/api/health`, { method: 'HEAD' })).status, 200)
  assert.equal(asked.length, 0)
})

test('a good request returns recipes, with tidy ingredients', async (t) => {
  const { asked, cook } = await start(t)
  const response = await cook({ ingredients: [' Chicken ', 'Garlic', 'Red\nonion'] })
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { recipes: [{ recipe: '# Adobo', cuisine: 'Filipino', photo: null }] })
  assert.deepEqual(asked, [['Chicken', 'Garlic', 'Red onion']])
})

test('bad requests are refused before they cost anything', async (t) => {
  const { asked, cook } = await start(t)
  const bad = [
    {},
    { ingredients: 'Chicken' },
    { ingredients: ['Chicken', 'Garlic'] },
    { ingredients: ['Chicken', 'Garlic', 7] },
    { ingredients: ['Chicken', 'Garlic', 'x'.repeat(41)] },
    { ingredients: Array(21).fill('Egg') },
    '{not json',
  ]
  for (const body of bad) assert.equal((await cook(body)).status, 400)
  assert.equal((await cook({ ingredients: ['x'.repeat(20000)] })).status, 413)
  assert.equal(asked.length, 0)
})

test('one visitor can’t request endless recipes', async (t) => {
  const { asked, cook } = await start(t)
  for (let i = 0; i < 10; i++) assert.equal((await cook({ ingredients: BAG })).status, 200)
  const refused = await cook({ ingredients: BAG })
  assert.equal(refused.status, 429)
  assert.match((await refused.json()).error, /try again/)
  assert.equal(asked.length, 10)
})

test('an AI failure doesn’t leak its details', async (t) => {
  t.mock.method(console, 'error', () => {})
  const { cook } = await start(t, { getRecipes: async () => { throw new Error('secret detail') } })
  const response = await cook({ ingredients: BAG })
  assert.equal(response.status, 502)
  assert.ok(!(await response.text()).includes('secret'))
})
