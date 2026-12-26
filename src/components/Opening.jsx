import Illustration from './Illustration.jsx'

/** The logo shown for a moment when the page first loads. CSS plays it once, then hides it. */
export default function Opening() {
  return (
    <div className="opening" aria-hidden="true">
      <Illustration name="onion" />
      <p>Ulam</p>
    </div>
  )
}
