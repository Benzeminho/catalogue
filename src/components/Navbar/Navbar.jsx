import './Navbar.css';
import { NavLink } from 'react-router';

function Navbar() {
  return (
    <nav className="navbar" aria-label="Navigation principale">
      <ul>
        <li>
          <NavLink to="/" end>Accueil</NavLink>
        </li>
        <li>
          <NavLink to="/catalogue">Catalogue</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
