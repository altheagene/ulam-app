import assert from 'node:assert/strict'
import test from 'node:test'
import { dishesFor, MENU } from '../server/menu.js'
import { namesOtherFood } from '../server/foods.js'

const titles = (bag) => dishesFor(bag).map(({ title }) => title)

test('every dish can be found with the foods it needs', () => {
  // Only foods that can't be typed by the name the menu uses.
  const typed = { bellpepper: 'bell pepper', soy: 'soy sauce', fishsauce: 'fish sauce', citrus: 'lemon', sour: 'tamarind', coconut: 'coconut milk', greens: 'spinach' }
  for (const { title, dish, needs } of MENU) {
    const bag = needs.map(([first]) => typed[first] ?? first)
    const found = dishesFor(bag).find((item) => item.dish === dish)
    assert.ok(found, `${title} is never suggested`)
    assert.ok(!namesOtherFood(found.title, bag.join(', ')), `${title} names food it doesn't need`)
  }
})

test('dishes need all their foods, in English or Filipino', () => {
  assert.ok(titles(['Manok', 'Suka', 'Toyo', 'Bawang']).includes('Chicken Adobo'))
  assert.ok(!titles(['Chicken', 'Soy sauce', 'Garlic']).includes('Chicken Adobo'))
  assert.ok(!titles(['Eggplant', 'Tomato', 'Onion']).includes('Shakshuka'))
})

test('sauces and broths don’t count as meat or fish', () => {
  assert.deepEqual(titles(['Fish sauce', 'Vinegar', 'Ginger', 'Garlic']), [])
  assert.deepEqual(titles(['Chicken broth', 'Flour', 'Rice vinegar']), [])
})
