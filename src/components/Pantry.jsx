import Illustration from './Illustration.jsx'

const SUGGESTIONS = ['Chicken', 'Garlic', 'Onion', 'Tomato', 'Egg', 'Rice', 'Soy sauce', 'Eggplant']

/** Common ingredients to tap instead of typing. */
export default function Pantry(props) {
  return (
    <section className="pantry" aria-labelledby="pantry-title">
      <h2 id="pantry-title">Or grab a common one</h2>
      <ul>
        {SUGGESTIONS.map((name) => (
          <li key={name}>
            <button type="button" disabled={props.used.includes(name.toLowerCase())} onClick={() => props.onAdd(name)}>
              <Illustration name={name} />
              {name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
