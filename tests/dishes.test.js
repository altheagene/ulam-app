import assert from 'node:assert/strict'
import test from 'node:test'
import { findDishPage } from '../server/dishes.js'

test('Filipino dishes are found in the title or the dish name', () => {
  assert.equal(findDishPage('Chicken Adobo Delight', ''), 'Adobo (Filipino dish)')
  assert.equal(findDishPage('Sour Chicken Soup', 'Sinigang'), 'Sinigang')
})

test('misleading and missing names give no photo', () => {
  assert.equal(findDishPage('Lumpia Shanghai', 'Lumpia'), null)
  assert.equal(findDishPage('Mystery Bowl', 'none'), null)
  assert.equal(findDishPage('Mystery Bowl', ''), null)
})
