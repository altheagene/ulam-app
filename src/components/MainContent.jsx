import React from 'react'
import Bayong from './Bayong.jsx'
import Book from './Book.jsx'
import Cooking from './Cooking.jsx'
import Pantry from './Pantry.jsx'

const MOST_INGREDIENTS = 20
const FAILED = 'The recipes didn’t come through. Your ingredients are still here, so please try again.'

function scrollTo(element, block) {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block })
}

export default function Main() {
  const [ingredients, setIngredients] = React.useState([])
  // The suggested dishes, each with its recipe, cuisine and a photo if one matches.
  const [recipes, setRecipes] = React.useState(null)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState('')
  const ingredientInput = React.useRef(null)
  const recipeTitle = React.useRef(null)
  const recipeArea = React.useRef(null)
  const errorMessage = React.useRef(null)

  const used = ingredients.map((item) => item.toLowerCase())

  function addIngredient(name) {
    const newIngredient = name.trim()
    if (!newIngredient || used.includes(newIngredient.toLowerCase())) return
    if (ingredients.length >= MOST_INGREDIENTS) {
      setError(`Your bag is full. A recipe can use up to ${MOST_INGREDIENTS} ingredients.`)
      return
    }
    setError('')
    setIngredients((prev) => [...prev, newIngredient])
  }

  function removeIngredient(name) {
    setError('')
    setIngredients((prev) => prev.filter((item) => item !== name))
  }

  function removeAll() {
    setError('')
    setIngredients([])
    // The button disappears with the ingredients, so keyboard users continue from the input.
    ingredientInput.current.focus({ preventScroll: true })
  }

  async function getRecipes() {
    setLoading(true)
    setError('')
    try {
      const response = await fetch('/api/recipe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ingredients }),
      })
      const data = await response.json()
      // 429 means a limit was reached, and the server explains which one.
      if (response.status === 429) return setError(data.error)
      if (!response.ok) throw new Error(`Server answered ${response.status}`)
      if (!data.recipes?.length) throw new Error('The answer had no recipes')
      setRecipes(data.recipes)
    } catch (err) {
      console.error(err)
      setError(FAILED)
    } finally {
      setLoading(false)
    }
  }

  // Follow what's happening: to the pot while it cooks, or to the message if it fails.
  React.useEffect(() => {
    if (loading) scrollTo(recipeArea.current, 'center')
    else if (error) scrollTo(errorMessage.current, 'center')
  }, [loading, error])

  React.useEffect(() => {
    if (!recipes) return
    recipeTitle.current.focus({ preventScroll: true })
    scrollTo(recipeArea.current, 'start')
  }, [recipes])

  return (
    <main>
      <div className="kitchen">
        <div className="intro">
          <h1>What’s in your kitchen?</h1>
          <p>Fill the bag with three or more ingredients and get three dishes to choose from.</p>
          <form action={(formData) => addIngredient(formData.get('ingredient'))}>
            <label htmlFor="ingredient">Type any ingredient you have</label>
            <input ref={ingredientInput} id="ingredient" type="text" name="ingredient" placeholder="Try calamansi, tofu or bangus" maxLength={40} autoComplete="off" />
            <button className="button">Add</button>
          </form>
        </div>
        <Bayong ingredients={ingredients} loading={loading} onRemove={removeIngredient} onRemoveAll={removeAll} onCook={getRecipes} />
        <Pantry used={used} onAdd={addIngredient} />
      </div>
      {error && <p className="error" role="alert" ref={errorMessage}>{error}</p>}
      {(loading || recipes) && (
        <div className="recipe" ref={recipeArea}>
          {loading ? <Cooking /> : <Book recipes={recipes} titleRef={recipeTitle} />}
        </div>
      )}
    </main>
  )
}
