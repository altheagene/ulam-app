/**
 * Splits the recipe text into a title, a short intro, the ingredient amounts and the other sections.
 * If the AI ignores the format we asked for, everything still shows under a general title.
 */
export function parseRecipe(text) {
  const [top, ...rest] = text.trim().split(/^##\s+/m)
  const heading = top.match(/^#\s+(.+)$/m)

  const sections = rest.map((part) => {
    const [first, ...lines] = part.split('\n')
    return { heading: first.replace(/[*:]/g, '').trim(), body: lines.join('\n').trim() }
  })

  const list = sections.find((section) => /ingredient/i.test(section.heading))
  const amounts = list ? readBullets(list.body) : []

  return {
    title: heading ? heading[1].replace(/\*/g, '').trim() : 'Your recipe',
    intro: top.replace(/^#\s+.+$/m, '').trim(),
    amounts,
    // The page shows the ingredients itself, unless the list couldn't be read.
    sections: amounts.length > 0 ? sections.filter((section) => section !== list) : sections,
  }
}

function readBullets(body) {
  const bullets = [...body.matchAll(/^\s*(?:[-*•]|\d+[.)])\s+(.+)$/gm)].map(([, item]) => item)
  // The AI sometimes forgets the bullets and writes one ingredient per line.
  const items = bullets.length > 0 ? bullets : body.split('\n')
  return [...new Set(items.map((item) => item.replace(/\*/g, '').trim()).filter(Boolean))]
}
