import assert from 'node:assert/strict'
import test from 'node:test'
import { readAnswer } from '../server/recipe.js'
import { parseRecipe } from '../src/parseRecipe.js'
import { pickDrawing } from '../src/pickDrawing.js'

const ANSWER = `Dish: Sinigang
# Chicken Sinigang
A sour soup.
## Ingredients
- 1 lb chicken
- 1 onion
## Directions
1. Boil the chicken.`

test('the dish name is taken out of the AI answer', () => {
  const { title, dish, recipe } = readAnswer(ANSWER)
  assert.equal(title, 'Chicken Sinigang')
  assert.equal(dish, 'Sinigang')
  assert.ok(!recipe.includes('Dish:'))
})

test('a recipe is split into the parts the page shows', () => {
  const parts = parseRecipe(readAnswer(ANSWER).recipe)
  assert.equal(parts.title, 'Chicken Sinigang')
  assert.equal(parts.intro, 'A sour soup.')
  assert.deepEqual(parts.amounts, ['1 lb chicken', '1 onion'])
  assert.deepEqual(parts.sections, [{ heading: 'Directions', body: '1. Boil the chicken.' }])
})

test('an answer in the wrong format still shows', () => {
  const parts = parseRecipe('Just mix it all.')
  assert.equal(parts.title, 'Your recipe')
  assert.equal(parts.intro, 'Just mix it all.')
})

test('ingredients get the right drawing in English and Filipino', () => {
  assert.equal(pickDrawing('Eggplant'), 'eggplant')
  assert.equal(pickDrawing('talong'), 'eggplant')
  assert.equal(pickDrawing('2 eggs'), 'egg')
  assert.equal(pickDrawing('something unknown'), 'jar')
})
