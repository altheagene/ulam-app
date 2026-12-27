import assert from 'node:assert/strict'
import test from 'node:test'
import { ingredientList, namesOtherFood, titleNamesDish } from '../server/foods.js'
import { readMatch } from '../server/photoMatch.js'

const INGREDIENTS = '- 1 lb chicken\n- 1 eggplant\n- 2 tbsp fish sauce'

test('only the ingredients part of a recipe is read', () => {
  const recipe = `# Soup\n## Ingredients\n${INGREDIENTS}\n## Directions\n1. Add shrimp to taste.`
  assert.equal(ingredientList(recipe), INGREDIENTS)
  assert.equal(ingredientList('Just mix it.'), '')
})

test('a photo of food the recipe doesn’t have is spotted', () => {
  assert.equal(namesOtherFood('Sinigang na hipon (shrimp)', INGREDIENTS), true)
  assert.equal(namesOtherFood('Fried fish', INGREDIENTS), true)
  assert.equal(namesOtherFood('Fried egg', INGREDIENTS), true)
  assert.equal(namesOtherFood('Chicken with eggplant and olives', INGREDIENTS), true)
  assert.equal(namesOtherFood('Chicken with eggplant', INGREDIENTS), false)
  assert.equal(namesOtherFood('1 lb egg noodles, 2 tbsp olive oil', 'Noodles'), false)
})

test('a photo is only used after a clear yes', () => {
  assert.equal(readMatch('Foods: chicken, eggplant\nMatch: yes', INGREDIENTS), true)
  assert.equal(readMatch('**Foods:** chicken\n**Match:** Yes', INGREDIENTS), true)
  assert.equal(readMatch('Foods: chicken, shrimp\nMatch: yes', INGREDIENTS), false)
  assert.equal(readMatch('Foods: chicken\nMatch: no', INGREDIENTS), false)
  assert.equal(readMatch('Match: yes', INGREDIENTS), false)
  assert.equal(readMatch('Looks tasty!', INGREDIENTS), false)
})

test('a recipe only borrows the photo of the dish it is named after', () => {
  assert.equal(titleNamesDish('Tomato and Onion Pasta', 'Pasta alla Puttanesca'), false)
  assert.equal(titleNamesDish('Chicken Lo Mein', 'Lo mein'), true)
  assert.equal(titleNamesDish('Tomato Shakshuka', 'Shakshouka'), true)
  assert.equal(titleNamesDish('Egg Fried Rice', 'Fried rice'), true)
})
