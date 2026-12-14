import { useState } from 'react'
import './SearchForm.css'

function SearchForm({ onSearch, filter, onFilterChange }) {
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    onSearch(text.trim())
  }

  function handleReset() {
    setText('')
    onSearch('')
    onFilterChange('tous')
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="search">Nom du personnage</label>
        <input
          id="search"
          type="text"
          placeholder="ex : Mathéo Pérez"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="filter">Afficher</label>
        <select
          id="filter"
          value={filter}
          onChange={(event) => onFilterChange(event.target.value)}
        >
          <option value="tous">Tous les personnages</option>
          <option value="films">Seulement ceux avec des films</option>
          <option value="series">Seulement ceux avec des séries</option>
        </select>
      </div>

      <button type="submit" className="btn">Rechercher</button>
      <button type="button" className="btn-reset" onClick={handleReset}>
        Réinitialiser
      </button>
    </form>
  )
}

export default SearchForm
