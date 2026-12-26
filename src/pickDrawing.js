// The first match wins, so "eggplant" comes before "egg" and "garlic" before "oil".
const matches = [
  ['mound', /\bsalt\b|sugar|flour|starch|\basin\b|asukal|baking/],
  ['bayleaf', /bay lea|laurel/],
  ['water', /\bwater\b|tubig/],
  ['eggplant', /eggplant|aubergine|talong/],
  ['soy', /soy|toyo|oyster|fish sauce|patis|worcester/],
  ['vinegar', /vinegar|suka/],
  ['sauce', /ketchup|sauce|paste|sriracha/],
  ['coconut', /coconut|gata|niyog/],
  ['garlic', /garlic|bawang|ahos/],
  ['onion', /onion|shallot|sibuyas/],
  ['tomato', /tomato|kamatis/],
  ['chili', /chil|sili|jalape/],
  ['pepper', /bell|capsicum|paprika|\bpeppers\b/],
  ['peppercorn', /pepper|paminta/],
  ['carrot', /carrot/],
  ['egg', /\beggs?\b|itlog/],
  ['chicken', /chicken|manok|turkey|duck/],
  ['pork', /pork|baboy|bacon|ham\b|liempo/],
  ['beef', /beef|baka\b|steak|meat|lamb/],
  ['shrimp', /shrimp|prawn|hipon|pasayan/],
  ['fish', /fish|isda|tuna|salmon|bangus|tilapia|sardine/],
  ['noodles', /noodle|pasta|spaghetti|pancit|macaroni|bihon|canton/],
  ['rice', /rice|kanin|bigas|quinoa/],
  ['mushroom', /mushroom|kabute/],
  ['potato', /potato|patatas|kamote|gabi\b/],
  ['greens', /cabbage|pechay|kangkong|spinach|lettuce|bok choy|repolyo|malunggay|broccoli|greens|basil|cilantro/],
  ['cheese', /cheese|keso|butter/],
  ['citrus', /calamansi|lemon|lime|orange/],
  ['ginger', /ginger|luya|turmeric/],
  ['tofu', /tofu|tokwa/],
  ['oil', /\boil\b|mantika/],
]

/** Finds the drawing for an ingredient, in English or Filipino. A jar stands in for the rest. */
export function pickDrawing(name) {
  const found = matches.find(([, pattern]) => pattern.test(name.toLowerCase()))
  return found ? found[0] : 'jar'
}
