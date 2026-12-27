import React from 'react'
import RecipePage from './RecipePage.jsx'
import { parseRecipe } from '../parseRecipe.js'

const TURN_TIME = 700

/** The suggested dishes as one cookbook. Tabs jump to a dish, and the buttons turn a page. */
export default function Book(props) {
  const [open, setOpen] = React.useState(0)
  // While a page turns, both the old and the new dish are showing.
  const [turn, setTurn] = React.useState(null)
  const touchStart = React.useRef(null)
  const dishes = props.recipes.map((item) => ({ ...parseRecipe(item.recipe), cuisine: item.cuisine, photo: item.photo }))
  const last = dishes.length - 1

  React.useEffect(() => {
    if (!turn) return
    const timer = setTimeout(() => setTurn(null), TURN_TIME)
    return () => clearTimeout(timer)
  }, [turn])

  function turnTo(index) {
    if (turn || index === open || index < 0 || index > last) return
    setTurn({ from: open, direction: index > open ? 'next' : 'back' })
    setOpen(index)
  }

  // Swiping sideways turns the page, but scrolling down doesn't.
  function endSwipe(event) {
    const start = touchStart.current
    touchStart.current = null
    if (!start) return
    const across = event.changedTouches[0].clientX - start.clientX
    const down = event.changedTouches[0].clientY - start.clientY
    if (Math.abs(across) > 60 && Math.abs(across) > Math.abs(down) * 2) turnTo(open + (across < 0 ? 1 : -1))
  }

  function role(index) {
    if (index === open) return 'open'
    return index === turn?.from ? 'closing' : 'closed'
  }

  if (last === 0) return <RecipePage {...dishes[0]} titleRef={props.titleRef} />

  return (
    <div className="book">
      <h2 className="book-title" ref={props.titleRef} tabIndex={-1}>{dishes.length} dishes you can make</h2>
      <ul className="book-tabs" aria-label="Choose a dish">
        {dishes.map(({ title, cuisine }, index) => (
          <li key={title}>
            <button type="button" aria-current={index === open ? 'true' : undefined} onClick={() => turnTo(index)}>
              {title}
              {cuisine && <span>{cuisine}</span>}
            </button>
          </li>
        ))}
      </ul>
      <div
        className="book-pages"
        data-turn={turn?.direction}
        onTouchStart={(event) => { touchStart.current = event.touches.length === 1 ? event.touches[0] : null }}
        onTouchEnd={endSwipe}
      >
        {dishes.map((dish, index) => (
          <RecipePage key={dish.title} {...dish} role={role(index)} />
        ))}
      </div>
      <nav className="book-nav" aria-label="Turn the page">
        <button type="button" className="button" disabled={open === 0} onClick={() => turnTo(open - 1)}>Previous dish</button>
        <p role="status"><span className="visually-hidden">{dishes[open].title}, </span>{open + 1} of {dishes.length}</p>
        <button type="button" className="button" disabled={open === last} onClick={() => turnTo(open + 1)}>Next dish</button>
      </nav>
    </div>
  )
}
