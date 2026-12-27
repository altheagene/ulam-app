// Each line: title | Wikipedia article | cuisine | foods it needs. A slash means any one of them will do,
// and * in the title becomes the meat or fish that was found. Oil, salt, sugar and spices aren't listed.
export const MENU = `
* Adobo | Philippine adobo | Filipino | chicken/pork vinegar soy garlic
* Sinigang | Sinigang | Filipino | pork/chicken/shrimp/fish/beef sour tomato onion
Chicken Tinola | Tinola | Filipino | chicken ginger greens/papaya
Chicken Afritada | Afritada | Filipino | chicken tomato potato carrot
Beef Kaldereta | Kaldereta | Filipino | beef tomato potato carrot
Bistek Tagalog | Bistek | Filipino | beef soy citrus onion
Tortang Talong | Tortang talong | Filipino | eggplant egg
Bicol Express | Bicol express | Filipino | pork coconut chili
Ginataang Manok | Ginataang manok | Filipino | chicken coconut garlic
Ginataang Kalabasa | Ginataang kalabasa | Filipino | squash coconut
Sinangag | Sinangag | Filipino | rice garlic
Arroz Caldo | Arroz caldo | Filipino | chicken rice ginger
Pancit Canton | Pancit canton | Filipino | noodles cabbage carrot soy
Paksiw na Isda | Paksiw | Filipino | fish vinegar ginger garlic
Oyakodon | Oyakodon | Japanese | chicken egg rice onion soy
Yakisoba | Yakisoba | Japanese | noodles cabbage carrot soy
Omurice | Omurice | Japanese | egg rice tomato onion
Nikujaga | Nikujaga | Japanese | beef/pork potato onion soy
Gyudon | Gyūdon | Japanese | beef onion rice soy
* Teriyaki | Teriyaki | Japanese | chicken/fish/beef soy ginger/garlic
Chicken Karaage | Karaage | Japanese | chicken soy ginger/garlic flour
Okonomiyaki | Okonomiyaki | Japanese | cabbage egg flour
Tamagoyaki | Tamagoyaki | Japanese | egg soy
Egg Fried Rice | Fried rice | Chinese | rice egg soy onion/garlic
Stir-fried Tomato and Scrambled Eggs | Stir-fried tomato and scrambled eggs | Chinese | tomato egg
* Chow Mein | Chow mein | Chinese | chicken/beef/pork/shrimp noodles soy cabbage/onion
* Lo Mein | Lo mein | Chinese | chicken/beef/pork/shrimp noodles soy carrot/cabbage
* Congee | Congee | Chinese | chicken/pork/fish rice
Mapo Tofu | Mapo tofu | Chinese | tofu pork/beef chili garlic
Soy Sauce Chicken | Soy sauce chicken | Chinese | chicken soy ginger
Red Braised Pork Belly | Red braised pork belly | Chinese | pork soy ginger
Di San Xian | Di san xian | Chinese | eggplant potato bellpepper garlic soy
Kimchi Fried Rice | Kimchi fried rice | Korean | kimchi rice
Kimchi Jjigae | Kimchi-jjigae | Korean | kimchi pork/tofu
Beef Bulgogi | Bulgogi | Korean | beef soy garlic
Dak-bokkeum-tang | Dak-bokkeum-tang | Korean | chicken potato chili soy garlic
Gyeran-jjim | Gyeran-jjim | Korean | egg carrot/onion
* Pad Kra Pao | Phat kaphrao | Thai | chicken/pork/beef basil chili garlic
Khao Phat | Khao phat | Thai | rice egg onion garlic
Khai Chiao | Khai chiao | Thai | egg fishsauce
Pad See Ew | Phat si-io | Thai | noodles egg soy greens/broccoli
Nasi Goreng | Nasi goreng | Indonesian | rice egg soy garlic onion
Mie Goreng | Mie goreng | Indonesian | noodles egg soy garlic cabbage/onion
Ayam Kecap | Ayam kecap | Indonesian | chicken soy garlic onion
Thit Kho | Thịt kho | Vietnamese | pork egg fishsauce/soy
Baingan Bharta | Baingan bharta | Indian | eggplant tomato onion garlic
Aloo Gobi | Aloo gobi | Indian | potato cauliflower
Egg Curry | Egg curry | Indian | egg tomato onion garlic
Chicken Curry | Chicken curry | Indian | chicken onion tomato garlic
Butter Chicken | Butter chicken | Indian | chicken tomato butter
Chana Masala | Chana masala | Indian | chickpea tomato onion
Khichdi | Khichdi | Indian | rice lentil
Shakshuka | Shakshouka | Tunisian | egg tomato onion
Menemen | Menemen (food) | Turkish | egg tomato bellpepper/onion
Imam Bayildi | İmam bayıldı | Turkish | eggplant tomato onion garlic
Mirza Ghassemi | Mirza ghassemi | Iranian | eggplant egg tomato garlic
Mujaddara | Mujaddara | Lebanese | rice lentil onion
Baba Ghanoush | Baba ghanoush | Lebanese | eggplant garlic citrus
Moussaka | Moussaka | Greek | eggplant beef/lamb tomato onion
Spaghetti Aglio e Olio | Spaghetti aglio e olio | Italian | pasta garlic
Pasta al Pomodoro | Pasta al pomodoro | Italian | pasta tomato garlic/onion
Pasta alla Norma | Pasta alla Norma | Italian | pasta eggplant tomato
Carbonara | Carbonara | Italian | pasta egg bacon cheese
Chicken Cacciatore | Cacciatore | Italian | chicken tomato onion garlic
Caponata | Caponata | Italian | eggplant tomato onion vinegar
Eggplant Parmigiana | Parmigiana | Italian | eggplant tomato cheese
Frittata | Frittata | Italian | egg onion/potato/mushroom cheese/tomato
Risotto | Risotto | Italian | rice onion cheese
Spanish Omelette | Spanish omelette | Spanish | egg potato
Pisto | Pisto | Spanish | eggplant tomato onion bellpepper
Arroz a la Cubana | Arroz a la cubana | Spanish | rice egg tomato
Gambas al Ajillo | Gambas al ajillo | Spanish | shrimp garlic
Arroz con Pollo | Arroz con pollo | Spanish | chicken rice onion garlic tomato
Ratatouille | Ratatouille | French | eggplant tomato onion garlic
French Onion Soup | French onion soup | French | onion bread cheese
Spanish Rice | Spanish rice | Mexican | rice tomato onion garlic
Picadillo | Picadillo | Mexican | beef/pork tomato onion garlic
Chicken Tinga | Tinga (dish) | Mexican | chicken tomato onion chili
Quesadillas | Quesadilla | Mexican | tortilla cheese
Ropa Vieja | Ropa vieja | Cuban | beef tomato onion bellpepper
Lomo Saltado | Lomo saltado | Peruvian | beef onion tomato soy potato
Arroz Chaufa | Arroz chaufa | Peruvian | rice egg soy chicken/pork/beef/shrimp
Jollof Rice | Jollof rice | Nigerian | rice tomato onion
Chicken Yassa | Yassa (food) | Senegalese | chicken onion citrus
Beef Goulash | Goulash | Hungarian | beef onion potato/tomato/bellpepper
Chicken Paprikash | Chicken paprikash | Hungarian | chicken onion
Lecsó | Lecsó | Hungarian | bellpepper tomato onion
Rösti | Rösti | Swiss | potato
Potato Pancakes | Potato pancake | Polish | potato egg onion
Bratkartoffeln | Bratkartoffeln | German | potato onion
Colcannon | Colcannon | Irish | potato cabbage
Irish Stew | Irish stew | Irish | lamb potato onion
Macaroni and Cheese | Macaroni and cheese | American | pasta cheese milk
Chicken Noodle Soup | Chicken noodle soup | American | chicken noodles/pasta carrot onion/garlic
Meatloaf | Meatloaf | American | beef egg onion bread
Fried Chicken | Fried chicken | American | chicken flour
Potato Salad | Potato salad | American | potato egg mayonnaise
Omelette | Omelette | French | egg
Begun Bhaja | Begun bhaja | Bangladeshi | eggplant
Hainanese Chicken Rice | Hainanese chicken rice | Singaporean | chicken rice ginger/garlic
Pollo al Ajillo | Pollo al ajillo | Spanish | chicken garlic
Chicken Tabaka | Chicken tabaka | Georgian | chicken garlic
Chakhokhbili | Chakhokhbili | Georgian | chicken tomato onion/garlic
Galinhada | Galinhada | Brazilian | chicken rice onion/garlic
Maqluba | Maqluba | Palestinian | chicken rice eggplant
Rice Pilaf | Pilaf | Turkish | rice onion
Tomato Rice | Tomato rice | Indian | rice tomato
Tomato Soup | Tomato soup | American | tomato onion/garlic
Tamago Kake Gohan | Tamago kake gohan | Japanese | rice egg soy
Soy Eggs | Soy egg | Chinese | egg soy
Zaalouk | Zaalouk | Moroccan | eggplant tomato garlic
Gaji-namul | Gaji-namul | Korean | eggplant soy
Strapatsada | Strapatsada | Greek | egg tomato
Fish Escabeche | Escabeche | Filipino | fish vinegar onion/ginger
Ikan Bakar | Ikan bakar | Indonesian | fish citrus/soy/garlic
Fish and Chips | Fish and chips | British | fish potato flour
Agedashi Tofu | Agedashi dōfu | Japanese | tofu soy
Dubu-jorim | Dubu-jorim | Korean | tofu soy garlic/onion
Tokwa’t Baboy | Tokwa't baboy | Filipino | tofu pork soy vinegar
Beef Stew | Beef stew | American | beef potato carrot onion
Tonkatsu | Tonkatsu | Japanese | pork egg flour/bread
Lechon Kawali | Lechon kawali | Filipino | pork garlic
Shrimp Scampi | Scampi | American | shrimp garlic butter
Patatas Bravas | Patatas bravas | Spanish | potato tomato
`
  .trim()
  .split('\n')
  .map((line) => {
    const [title, dish, cuisine, needs] = line.split('|').map((part) => part.trim())
    return { title, dish, cuisine, needs: needs.split(' ').map((need) => need.split('/')) }
  })

// How people type each food, in English or Filipino.
const FOODS = {
  chicken: /chicken|manok/,
  pork: /\bpork\b|baboy|liempo/,
  bacon: /bacon|\bham\b/,
  beef: /\bbeef\b|\bbaka\b|\bsteak\b/,
  lamb: /\blamb\b|mutton/,
  fish: /\bfish\b|\bisda\b|bangus|milkfish|tilapia|salmon|\btuna\b|\bcod\b/,
  shrimp: /shrimp|prawn|hipon/,
  egg: /\beggs?\b(?! noodle)|\bitlog\b/,
  tofu: /\btofu\b|tokwa/,
  rice: /\brice\b(?! (?:noodle|vinegar|paper|flour|wine))|\bkanin\b|\bbigas\b/,
  noodles: /noodle|pancit|canton|bihon|\bmiki\b|ramen|udon/,
  pasta: /pasta|spaghetti|macaroni|penne|linguin|fettuccin/,
  bread: /\bbread\b|tinapay|pandesal/,
  tortilla: /tortilla/,
  flour: /flour|harina|starch/,
  tomato: /tomato|kamatis/,
  onion: /onion|sibuyas|shallot/,
  garlic: /garlic|bawang/,
  ginger: /ginger|luya/,
  potato: /(?<!sweet )potato|patatas/,
  carrot: /carrot|karot/,
  cabbage: /cabbage|repolyo/,
  greens: /malunggay|moringa|spinach|pechay|bok choy|kangkong|gai lan/,
  papaya: /papaya|chayote|sayote/,
  squash: /squash|kalabasa|pumpkin/,
  eggplant: /eggplant|aubergine|talong/,
  bellpepper: /bell pepper|capsicum/,
  chili: /chil[il]|\bsili\b|\blabuyo\b|gochu/,
  broccoli: /broccoli/,
  cauliflower: /cauliflower/,
  mushroom: /mushroom|kabute/,
  basil: /basil/,
  kimchi: /kimchi/,
  lentil: /lentil|\bdal\b/,
  chickpea: /chickpea|garbanzo/,
  coconut: /coconut milk|coconut cream|\bgata\b/,
  citrus: /calamansi|kalamansi|lemon|\blimes?\b/,
  sour: /tamarind|sampalok|kamias|calamansi|kalamansi|sinigang/,
  soy: /soy sauce|\btoyo\b/,
  vinegar: /vinegar|\bsuka\b/,
  fishsauce: /fish sauce|\bpatis\b/,
  cheese: /cheese|\bkeso\b/,
  butter: /\bbutter\b/,
  milk: /\bmilk\b/,
  mayonnaise: /mayo/,
}
// "Chicken broth" isn't chicken, and "peanut butter" isn't butter.
const ONLY_FLAVOR = /\b(?:chicken|beef|pork|fish|shrimp|mushroom)[ -]+(?:broth|stock|cubes?|powder|bouillon|paste)\b|peanut butter/g

function foodsInBag(ingredients) {
  const names = ingredients.map((name) => name.toLowerCase().replace(ONLY_FLAVOR, ''))
  return Object.keys(FOODS).filter((food) =>
    names.some((name) => FOODS[food].test(food === 'fish' ? name.replace(/fish sauce/, '') : name)),
  )
}

/** The menu's dishes that can be cooked from the bag, best fit first, with some chance so it isn't always the same three. */
export function dishesFor(ingredients, random = Math.random) {
  const bag = foodsInBag(ingredients)
  return MENU.map(({ title, dish, cuisine, needs }) => {
    const found = needs.map((choices) => choices.find((food) => bag.includes(food)))
    const main = found[0] ?? ''
    return {
      title: title.replace('*', main.charAt(0).toUpperCase() + main.slice(1)),
      dish,
      cuisine,
      foods: found,
      fit: found.length + random() * 2,
    }
  })
    .filter(({ foods }) => foods.every(Boolean))
    .sort((a, b) => b.fit - a.fit)
    .map(({ title, dish, cuisine, foods }) => ({ title, dish, cuisine, foods, onMenu: true }))
}

