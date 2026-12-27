import BananaLeaf from './BananaLeaf.jsx'
import Illustration from './Illustration.jsx'

const MINIMUM = 3
// Two rows fit in the bag's opening. The label always lists everything.
const FRONT_ROW = 5
const BACK_ROW = 4

/** Where each drawing sits: a front row deep in the bag, then a back row peeking over it. */
function placeInBag(index, total) {
  const inFront = index < FRONT_ROW
  const place = inFront ? index : index - FRONT_ROW
  const rowSize = inFront ? Math.min(total, FRONT_ROW) : total - FRONT_ROW
  const fromMiddle = place - (rowSize - 1) / 2

  return {
    left: `${50 + fromMiddle * 17}%`,
    // How much of the drawing is below the rim. The ends sink more, so the pile is rounded.
    '--sunk': `${(inFront ? 20 : -24) + Math.abs(fromMiddle) * 3}%`,
    rotate: `${fromMiddle * 6 + (index % 2 ? 4 : -4)}deg`,
    zIndex: inFront ? 2 : 1,
  }
}

/** The woven market bag: what you have so far, and the button that asks for recipes. */
export default function Bayong(props) {
  const { ingredients, loading } = props
  const missing = MINIMUM - ingredients.length

  const drawn = ingredients.slice(-(FRONT_ROW + BACK_ROW))
  const listed = [...ingredients].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }))

  let status = `${ingredients.length} ingredients ready`
  if (missing > 0) status = `Add ${missing} more ${ingredients.length > 0 ? 'to get recipes' : 'ingredients to start'}`
  if (loading) status = 'Writing your recipes…'

  return (
    <section className="bayong" aria-label="Your ingredients">
      <div className="bayong-pile">
        <svg className="bayong-handles" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
          <path className="handle-back" d="M84 200C84 40 104 20 150 20s66 20 66 180" />
        </svg>
        {drawn.map((item, index) => (
          <span key={item} className="bayong-item" style={placeInBag(index, drawn.length)}>
            <Illustration name={item} />
          </span>
        ))}
        <svg className="bayong-handles in-front" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
          <path className="handle" d="M62 200C62 30 90 8 150 8s88 22 88 192" />
          <path className="handle-twist" d="M62 200C62 30 90 8 150 8s88 22 88 192" />
        </svg>
      </div>
      <BananaLeaf className="bayong-leaf" />
      <div className="bayong-front">
        <div className="bayong-label">
          {ingredients.length === 0 ? (
            <p>Your bag is empty. Type any ingredient, or grab a common one.</p>
          ) : (
            <ul>
              {listed.map((item) => (
                <li key={item}>
                  {item}
                  <button type="button" aria-label={`Remove ${item}`} onClick={() => props.onRemove(item)}>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2 2l8 8M10 2l-8 8" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {ingredients.length > 0 && (
            <button type="button" className="bayong-empty" onClick={props.onRemoveAll}>Remove all</button>
          )}
          <div className="bayong-action">
            <p role="status">{status}</p>
            <button type="button" className="button" disabled={missing > 0 || loading} onClick={props.onCook}>
              {loading && <span className="spinner" aria-hidden="true" />}
              {loading ? 'Cooking…' : 'Get recipes'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
