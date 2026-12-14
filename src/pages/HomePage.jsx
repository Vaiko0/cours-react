import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <div>
      <h1>FanBase Disney</h1>
      <p>
        Ce site liste les personnages Disney et les films, séries dans laquelle ils apparraissent.
      </p>
      <p>
        Le CSS de ce site à était fait par IA.. #BientotAuChomage
      </p>
      <Link to="/personnages" className="btn home-btn">Voir les personnages</Link>
    </div>
  )
}

export default HomePage
