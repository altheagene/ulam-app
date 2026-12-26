import React from 'react'

/** A photo of the dish with the credit its licence requires. Hides itself if it can't load. */
export default function DishPhoto(props) {
  const { dish, url, source, author, license, licenseUrl } = props.photo
  const [failed, setFailed] = React.useState(false)
  if (failed) return null

  return (
    <figure className="dish-photo">
      <img src={url} alt={dish} onError={() => setFailed(true)} />
      <figcaption>
        {dish}. Yours may look different.{' '}
        <a href={source} target="_blank" rel="noreferrer">Photo by {author}</a>,{' '}
        {licenseUrl ? <a href={licenseUrl} target="_blank" rel="noreferrer">{license}</a> : license}, cropped
      </figcaption>
    </figure>
  )
}
