import ReactMarkdown from 'react-markdown'
import DishPhoto from './DishPhoto.jsx'
import { parseRecipe } from '../parseRecipe.js'

/** The finished recipe, laid out like an open cookbook: the dish on the left page, the steps on the right. */
export default function RecipePage(props) {
  const { title, intro, amounts, sections } = parseRecipe(props.recipe)

  return (
    <article className="recipe-page">
      <div className="recipe-dish">
        <h2 ref={props.titleRef} tabIndex={-1}>{title}</h2>
        {props.photo && <DishPhoto photo={props.photo} />}
        {amounts.length > 0 && (
          <section className="recipe-ingredients">
            <h3>Ingredients</h3>
            <ul>
              {amounts.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        )}
      </div>
      <div className="recipe-steps">
        {intro && <div className="recipe-intro"><ReactMarkdown>{intro}</ReactMarkdown></div>}
        {sections.map((section) => (
          <section key={section.heading}>
            <h3>{section.heading}</h3>
            <ReactMarkdown>{section.body}</ReactMarkdown>
          </section>
        ))}
      </div>
    </article>
  )
}
