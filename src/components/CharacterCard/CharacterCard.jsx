import { Link } from 'react-router-dom'
import './CharacterCard.css'

function CharacterCard({ id, name, films = [] }) {
  return (
    <Link to={`/personnages/${id}`} className="character-card">
      <h2>{name}</h2>
      <p>
        {films.length} {films.length > 1 ? 'films' : 'film'}
      </p>
    </Link>
  )
}

export default CharacterCard
