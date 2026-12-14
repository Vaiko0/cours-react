import { useEffect, useState } from 'react'
import { getCharacters } from '../services/disneyApi'
import Loader from '../components/Loader/Loader'
import ErrorMessage from '../components/ErrorMessage/ErrorMessage'
import CharacterCard from '../components/CharacterCard/CharacterCard'
import SearchForm from '../components/SearchForm/SearchForm'
import Pagination from '../components/Pagination/Pagination'
import { secretCharacter } from '../secret'

function CharactersPage() {
  const [characters, setCharacters] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('tous')

  useEffect(() => {
    async function loadCharacters() {
      setIsLoading(true)
      setError(null)
      try {
        const result = await getCharacters(page, search)
        setCharacters(result.characters)
        setTotalPages(result.totalPages)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }
    loadCharacters()
  }, [page, search])

  function handleSearch(name) {
    setSearch(name)
    setPage(1) 
  }

   let visibleCharacters = characters
  if (filter === 'films') {
    visibleCharacters = characters.filter((c) => c.films && c.films.length > 0)
  } else if (filter === 'series') {
    visibleCharacters = characters.filter((c) => c.tvShows && c.tvShows.length > 0)
  }

  if (search.toLowerCase() === 'mathéo pérez') {
    visibleCharacters = [secretCharacter, ...visibleCharacters]
  }

  return (
    <div>
      <h1>Personnages</h1>

      <SearchForm onSearch={handleSearch} filter={filter} onFilterChange={setFilter} />

      {isLoading && <Loader />}

      {!isLoading && error && <ErrorMessage message={error} />}

      {!isLoading && !error && visibleCharacters.length === 0 && (
        <p>Aucun personnage trouvé.</p>
      )}

      {!isLoading && !error && visibleCharacters.length > 0 && (
        <>
          <div className="character-grid">
            {visibleCharacters.map((c) => (
              <CharacterCard
                key={c._id}
                id={c._id}
                name={c.name}
                films={c.films}
              />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  )
}

export default CharactersPage
