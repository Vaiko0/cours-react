import { Link } from 'react-router-dom'

function NotFoundPage({ message = "Cette page n'existe pas. Faut pas inventer hein >:(" }) {
  return (
    <div className="not-found">
      <h1>Erreur 404</h1>
      <p>{message}</p>
      <Link to="/">Retour à l'accueil</Link>
    </div>
  )
}

export default NotFoundPage
