import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCharacter } from '../services/disneyApi'
import Loader from '../components/Loader/Loader'
import ErrorMessage from '../components/ErrorMessage/ErrorMessage'
import NotFoundPage from './NotFoundPage'
import './CharacterDetailPage.css'
import { secretCharacter } from '../secret'

function InfoList({ title, items }) {
  if (!items || items.length === 0) {
    return null
  }
  return (
    <section className="info-list">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

function CharacterDetailPage() {
  const { id } = useParams() 
  const [character, setCharacter] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadCharacter() {
      setIsLoading(true)
      setError(null)
      if (id === 'secret') {
       setCharacter(secretCharacter)
       setIsLoading(false)
        return
      }
      try {
        const data = await getCharacter(id)
        setCharacter(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }
    loadCharacter()
  }, [id])

  if (isLoading) return <Loader />
  if (error) return <ErrorMessage message={error} />
  if (!character) return <NotFoundPage message="Ce personnage n'existe pas. Le pauvre.." />

  return (
    <div className="detail">
      <Link to="/personnages">← Retour à la liste</Link>

      <div className="detail-header">
        <h1>{character.name}</h1>
        <p>
          Présent dans {character.films.length} film(s) et {character.tvShows.length} série(s).
        </p>
        {character.sourceUrl && (
          <a href={character.sourceUrl} target="_blank" rel="noreferrer">
            Voir sa page sur le wiki Disney
          </a>
        )}
      </div>

      <InfoList title="Films" items={character.films} />
      <InfoList title="Courts-métrages" items={character.shortFilms} />
      <InfoList title="Séries" items={character.tvShows} />
      <InfoList title="Jeux vidéo" items={character.videoGames} />
      <InfoList title="Attractions" items={character.parkAttractions} />
      <InfoList title="Alliés" items={character.allies} />
      <InfoList title="Ennemis" items={character.enemies} />
    </div>
  )
}

export default CharacterDetailPage
