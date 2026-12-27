import assert from 'node:assert/strict'
import test from 'node:test'
import { chooseDishes, readIdeas, writeRecipes } from '../server/recipe.js'
import { parseRecipe } from '../src/parseRecipe.js'
import { pickDrawing } from '../src/pickDrawing.js'

const ANSWER = `# Chicken Sinigang
A sour soup.
## Ingredients
- 1 lb chicken
- 1 onion
## Directions
1. Boil the chicken.`

test('dish ideas are read, whatever list style the AI uses', () => {
  const ideas = readIdeas(`Here are three dishes:
1. **Chicken Sinigang** | Sinigang | Filipino
- Shakshuka | *Shakshouka* (adapted) | Tunisian
Garlic Bowl | none | Fusion`)
  assert.deepEqual(ideas, [
    { title: 'Chicken Sinigang', dish: 'Sinigang', cuisine: 'Filipino' },
    { title: 'Shakshuka', dish: 'Shakshouka', cuisine: 'Tunisian' },
    { title: 'Garlic Bowl', dish: '', cuisine: 'Fusion' },
  ])
})

test('three dishes of different cuisines come from the menu, without asking the AI', async () => {
  const noAI = async () => assert.fail('The AI was asked')
  const dishes = await chooseDishes(['Chicken', 'Noodles', 'Cabbage', 'Carrot', 'Garlic', 'Soy sauce', 'Egg'], noAI)
  assert.equal(dishes.length, 3)
  assert.equal(new Set(dishes.map(({ cuisine }) => cuisine)).size, 3)
})

test('one fitting dish is enough, so the AI isn’t asked for more', async () => {
  const noAI = async () => assert.fail('The AI was asked')
  const dishes = await chooseDishes(['Shrimp', 'Garlic', 'Dill'], noAI)
  assert.deepEqual(dishes.map(({ title }) => title), ['Gambas al Ajillo'])
})

test('the AI suggests dishes when none on the menu fit, with food the person has', async () => {
  const ask = async () => 'Shrimp Taco | Taco | Mexican\nBeet Salad | Beetroot | Russian\nBorscht | Borscht | Ukrainian'
  const dishes = await chooseDishes(['Beetroot', 'Dill', 'Sour cream'], ask)
  assert.deepEqual(dishes.map(({ title }) => title), ['Beet Salad', 'Borscht'])
})

test('a recipe that needs missing food is left out', async () => {
  const ask = async (prompt) => {
    if (prompt.includes('Suggest')) return 'Borscht | Borscht | Ukrainian\nBeet Salad | Beetroot | Russian'
    return prompt.includes('Salad') ? '# Beet Salad\n## Ingredients\n- 1 lb shrimp' : '# Borscht\n## Ingredients\n- 2 beetroots'
  }
  const recipes = await writeRecipes(['Beetroot', 'Dill', 'Sour cream'], ask)
  assert.deepEqual(recipes.map(({ title }) => title), ['Borscht'])
})

test('one failed recipe doesn’t lose the others', async () => {
  const ask = async (prompt) => {
    if (prompt.includes('Suggest')) return 'Borscht | Borscht | Ukrainian\nBeet Salad | Beetroot | Russian'
    if (prompt.includes('for Borscht')) throw new Error('busy')
    return '# Beet Salad'
  }
  const recipes = await writeRecipes(['Beetroot', 'Dill', 'Sour cream'], ask)
  assert.deepEqual(recipes.map(({ title }) => title), ['Beet Salad'])
  await assert.rejects(writeRecipes(['Dill'], async () => 'Sorry, I can’t help.'))
})

test('a recipe is split into the parts the page shows', () => {
  const parts = parseRecipe(ANSWER)
  assert.equal(parts.title, 'Chicken Sinigang')
  assert.equal(parts.intro, 'A sour soup.')
  assert.deepEqual(parts.amounts, ['1 lb chicken', '1 onion'])
  assert.deepEqual(parts.sections, [{ heading: 'Directions', body: '1. Boil the chicken.' }])
})

test('ingredients without bullets are still a list', () => {
  const { amounts } = parseRecipe('# Noodles\n## Ingredients\n1 lb chicken\n1/2 cup soy sauce\n\n## Directions\n1. Cook.')
  assert.deepEqual(amounts, ['1 lb chicken', '1/2 cup soy sauce'])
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
