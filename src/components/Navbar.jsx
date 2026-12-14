import { NavLink } from 'react-router'

// NavLink ajoute tout seul la classe "active" et aria-current="page"
// sur le lien de la page courante.
function Navbar() {
  return (
    <nav className="navbar" aria-label="Navigation principale">
      <ul>
        <li>
          {/* end : sinon "Accueil" serait actif sur toutes les pages */}
          <NavLink to="/" end>Accueil</NavLink>
        </li>
        <li>
          <NavLink to="/catalogue">Catalogue</NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
