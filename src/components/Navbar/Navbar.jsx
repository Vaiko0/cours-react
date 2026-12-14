import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <span className="logo">Cours React Disney</span>
      <nav aria-label="Navigation principale">
        <NavLink to="/" end>Accueil</NavLink>
        <NavLink to="/personnages">Personnages</NavLink>
      </nav>
    </header>
  )
}

export default Navbar
