
import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router'

function Navbar({ cart, user, logout }) {

  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const totalItems = cart.reduce(
    (total, product) =>
      total + (product.quantity || 1),
    0
  )

  function closeMenu() {
    setMenuOpen(false)
  }

  function handleLogout() {
    logout()
    closeMenu()
    navigate('/login')
  }

  return (
    <nav className="main-navbar">

      <NavLink
        to="/"
        className="navbar-brand"
        onClick={closeMenu}
      >
        <h2>🌱 AgroConnect</h2>
      </NavLink>

      <ul
        id="navigation-menu"
        className={`nav-links ${menuOpen ? 'open' : ''}`}
      >

        <li>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/about" onClick={closeMenu}>
            About Us
          </NavLink>
        </li>

       
<li>
  <NavLink
    to="/marketplace"
    onClick={closeMenu}
  >
    Marketplace
  </NavLink>
</li>

{/* WISHLIST LINK */}

<li>
  <NavLink
    to="/wishlist"
    onClick={closeMenu}
  >
    ♡ Wishlist
  </NavLink>
</li>



        <li>
          <NavLink
            to="/farming-resources"
            onClick={closeMenu}
          >
            Farming Resources
          </NavLink>
        </li>

        {(!user || user.role === 'farmer') && (
          <li>
            <NavLink
              to="/dashboard"
              onClick={closeMenu}
            >
              Farmer Dashboard
            </NavLink>
          </li>
        )}

        {user ? (
          <>
            <li>
              <NavLink
                to="/account"
                onClick={closeMenu}
              >
                My Account
              </NavLink>
            </li>

            <li>
              <button
                className="logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink to="/login" onClick={closeMenu}>
                Login
              </NavLink>
            </li>

            <li>
              <NavLink to="/signup" onClick={closeMenu}>
                Sign Up
              </NavLink>
            </li>
          </>
        )}

      </ul>

      <div className="navbar-actions">

        <div className="cart-nav-item">
          <NavLink
            to="/cart"
            onClick={closeMenu}
            aria-label={`Shopping cart, ${totalItems} items`}
          >
            <span>🛒</span>
            <span className="cart-text">Cart</span>

            <span className="cart-count">
              {totalItems}
            </span>
          </NavLink>
        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="navigation-menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </div>

    </nav>
  )
}

export default Navbar
