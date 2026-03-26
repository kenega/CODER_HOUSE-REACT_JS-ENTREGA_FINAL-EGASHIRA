import { NavLink, Link } from 'react-router-dom';
import CartWidget from '../CartWidget/CartWidget';

function NavBar() {
  return (
    <header className="navbar">
      <div className="container navbar__content">
        <Link to="/" className="navbar__brand">
          KH Tech Store
        </Link>

        <nav className="navbar__nav">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Inicio
          </NavLink>
          <NavLink
            to="/categoria/perifericos"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Periféricos
          </NavLink>
          <NavLink
            to="/categoria/audio"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Audio
          </NavLink>
          <NavLink
            to="/categoria/accesorios"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Accesorios
          </NavLink>
        </nav>

        <CartWidget />
      </div>
    </header>
  );
}

export default NavBar;
