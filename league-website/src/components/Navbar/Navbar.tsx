import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../../styles/components/Navbar.css';

interface NavItem {
  label: string;
  to: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Our Services', to: '/solutions' },
  { label: 'How We Work', to: '/how-we-work' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="navbar-header">
        <nav className="navbar-container" aria-label="Main navigation">
          <Link to="/" className="navbar-brand" onClick={closeMenu}>
            <img
              src="/logo-black.svg"
              alt="LEAGUE Consultancy Logo"
              className="navbar-logo"
            />
            <span className="navbar-brand-text">LEAGUE Consultancy</span>
          </Link>

          <ul className="navbar-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    isActive ? 'navbar-link navbar-link--active' : 'navbar-link'
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <Link to="/contact" className="navbar-cta">
              Start a Conversation
            </Link>
          </div>

          <button
            type="button"
            className="navbar-mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div className="navbar-mobile-drawer" role="dialog" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? 'navbar-mobile-link navbar-mobile-link--active'
                  : 'navbar-mobile-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={closeMenu}
            className="navbar-cta navbar-mobile-cta"
          >
            Start a Conversation
          </Link>
        </div>
      )}
    </>
  );
}
