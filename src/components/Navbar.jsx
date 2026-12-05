import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router'
import Brand from './Brand.jsx'

export default function Navbar({ cart, user, logout }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const totalItems = cart.reduce((total, product) => total + (product.quantity || 1), 0)
  const close = () => setMenuOpen(false)

  function toggleMenu() {
    setMenuOpen(!menuOpen)
    if (!menuOpen) {
      requestAnimationFrame(() => document.querySelector('#navigation-menu a')?.focus())
    }
  }

  function handleLogout() {
    logout()
    close()
    navigate('/login')
  }

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <nav className="site-nav" aria-label="Main navigation" onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          close()
          document.getElementById('site-menu-toggle')?.focus()
        }
      }}>
        <Brand onClick={close} />
        <div id="navigation-menu" className={`site-menu${menuOpen ? ' is-open' : ''}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/marketplace" onClick={close}>Marketplace</NavLink>
          <NavLink to="/farming-resources" onClick={close}>Resources</NavLink>
          <NavLink to="/about" onClick={close}>About</NavLink>
          <NavLink to="/wishlist" onClick={close}>Wishlist</NavLink>
          {user?.role === 'farmer' && <NavLink to="/dashboard" onClick={close}>Dashboard</NavLink>}
          {user ? (
            <>
              <NavLink to="/account" onClick={close}>Account</NavLink>
              <button type="button" className="nav-logout" onClick={handleLogout}>Log out</button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={close}>Log in</NavLink>
              <NavLink className="nav-signup" to="/signup" onClick={close}>Sign up</NavLink>
            </>
          )}
        </div>
        <div className="site-nav-actions">
          <NavLink className="nav-basket" to="/cart" onClick={close} aria-label={`Shopping cart, ${totalItems} items`}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9h18l-2 11H5L3 9Zm4 0 3-5m7 5-3-5M9 13v3m6-3v3" />
            </svg>
            <span>{totalItems}</span>
          </NavLink>
          <button type="button" id="site-menu-toggle" className="site-menu-toggle" aria-expanded={menuOpen} aria-controls="navigation-menu" onClick={toggleMenu}>
            <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span><span className="customer-sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </nav>
    </header>
  )
}
