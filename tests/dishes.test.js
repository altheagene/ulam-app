import assert from 'node:assert/strict'
import test from 'node:test'
import { findDishPage } from '../server/dishes.js'

test('Filipino dishes are found in the title or the dish name', () => {
  assert.equal(findDishPage({ title: 'Chicken Adobo Delight', dish: '', cuisine: 'Filipino' }), 'Adobo (Filipino dish)')
  assert.equal(findDishPage({ title: 'Sour Chicken Soup', dish: 'Sinigang', cuisine: 'Filipino' }), 'Sinigang')
})

test('misleading and missing names give no photo', () => {
  assert.equal(findDishPage({ title: 'Lumpia Shanghai', dish: 'Lumpia', cuisine: 'Filipino' }), null)
  assert.equal(findDishPage({ title: 'Mystery Bowl', dish: '', cuisine: 'Filipino' }), null)
  assert.equal(findDishPage({ title: 'Mystery Bowl', dish: '', cuisine: 'Thai' }), null)
})

test('other cuisines keep their own dish', () => {
  assert.equal(findDishPage({ title: 'Pork Adobo', dish: 'Adobo', cuisine: 'Mexican' }), 'Adobo')
})
