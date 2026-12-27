import React from 'react'
import RecipePage from './RecipePage.jsx'
import { parseRecipe } from '../parseRecipe.js'

const TURN_TIME = 700

/** The suggested dishes as one cookbook. Tabs jump to a dish. The side arrows, a swipe or a click on a page turn it. */
function Arrow(props) {
  const next = props.direction === 'next'
  return (
    <div className="book-side" data-side={props.direction}>
      <button type="button" aria-label={next ? 'Next dish' : 'Previous dish'} aria-disabled={props.atEnd} onClick={props.onClick}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={next ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'} />
        </svg>
      </button>
    </div>
  )
}

export default function Book(props) {
  const [open, setOpen] = React.useState(0)
  // While a page turns, both the old and the new dish are showing.
  const [turn, setTurn] = React.useState(null)
  const touchStart = React.useRef(null)
  const book = React.useRef(null)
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
    // On a phone a recipe is long, so start the next one from its top.
    const isPhone = window.matchMedia('(max-width: 799px)').matches
    if (isPhone && book.current.getBoundingClientRect().top < 0) book.current.scrollIntoView()
  }

  // The right side goes forward and the left side goes back, unless the click was for a link or to select text.
  function clickPage(event) {
    if (event.target.closest('a') || !window.getSelection().isCollapsed) return
    const { left, width } = event.currentTarget.getBoundingClientRect()
    turnTo(open + (event.clientX > left + width / 2 ? 1 : -1))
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
      <div className="book-spread" ref={book}>
        <Arrow direction="back" atEnd={open === 0} onClick={() => turnTo(open - 1)} />
        <div
          className="book-pages"
          data-turn={turn?.direction}
          data-first={open === 0 || undefined}
          data-last={open === last || undefined}
          onClick={clickPage}
          onTouchStart={(event) => { touchStart.current = event.touches.length === 1 ? event.touches[0] : null }}
          onTouchEnd={endSwipe}
        >
          {dishes.map((dish, index) => (
            <RecipePage key={dish.title} {...dish} role={role(index)} />
          ))}
        </div>
        <Arrow direction="next" atEnd={open === last} onClick={() => turnTo(open + 1)} />
      </div>
      <p className="visually-hidden" role="status">{dishes[open].title}, {open + 1} of {dishes.length}</p>
    </div>
  )
}
