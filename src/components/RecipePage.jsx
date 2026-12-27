import ReactMarkdown from 'react-markdown'
import DishPhoto from './DishPhoto.jsx'

/** One recipe as two pages of a cookbook: the dish on the left, the steps on the right. */
export default function RecipePage(props) {
  const { title, intro, amounts, sections, photo, role } = props

  return (
    <article className="recipe-page" data-role={role} inert={role !== undefined && role !== 'open'}>
      <div className="recipe-dish">
        <h2 ref={props.titleRef} tabIndex={-1}>{title}</h2>
        {photo && <DishPhoto photo={photo} />}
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
