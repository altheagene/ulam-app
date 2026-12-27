// Filipino dishes whose Wikipedia photo was checked by eye.
// Each entry is [words to look for in the recipe, Wikipedia page]. The first match wins.
const DISHES = [
  [/sinangag|garlic fried rice/, 'Sinangag'],
  [/sinigang/, 'Sinigang'],
  [/adobo|adobong/, 'Adobo (Filipino dish)'],
  [/tinola|tinolang/, 'Tinola'],
  [/tortang talong|eggplant omelet/, 'Tortang talong'],
  [/arroz caldo|lugaw/, 'Arroz caldo'],
  [/[ck]aldereta/, 'Kaldereta'],
  [/afritada/, 'Afritada'],
  [/menudo/, 'Menudo (Filipino stew)'],
  [/mechado/, 'Mechado'],
  [/kare[- ]kare/, 'Kare-kare'],
  [/pinakbet|pakbet/, 'Pinakbet'],
  [/bicol express/, 'Bicol express'],
  [/bulalo/, 'Bulalo'],
  [/nilaga/, 'Nilaga'],
  [/pancit/, 'Pancit'],
  [/bistek/, 'Bistek'],
  [/paksiw/, 'Paksiw'],
  [/ginataang manok/, 'Ginataang manok'],
  [/ginataan/, 'Ginataan'],
  [/sisig/, 'Sisig'],
  [/lechon kawali/, 'Lechon kawali'],
  [/dinuguan/, 'Dinuguan'],
  [/inasal/, 'Chicken inasal'],
  [/humba/, 'Humba'],
  [/\blaing\b/, 'Laing (food)'],
  [/champorado/, 'Champorado'],
  [/kinilaw/, 'Kinilaw'],
  [/\btapa\b|tapsilog/, 'Tapa (Filipino cuisine)'],
]

// These names lead to a foreign dish or a poor photo, so no photo is better.
const MISLEADING = /longgani[sz]a|escabeche|p[ou]chero|lumpia/

/** Picks the Wikipedia page for a recipe, or null when a photo would be a wrong guess. */
export function findDishPage({ title, dish, cuisine }) {
  // Other cuisines share some of these names. Mexican adobo, for example, is a different dish.
  if (!/filipino|philippine/i.test(cuisine)) return dish || null
  for (const name of [title.toLowerCase(), dish.toLowerCase()]) {
    const match = DISHES.find(([words]) => words.test(name))
    if (match) return match[1]
    if (MISLEADING.test(name)) return null
  }
  return dish || null
}
