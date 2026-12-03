
import { NavLink, useNavigate } from 'react-router'

function Navbar({ cart, user, logout }) {

  const navigate = useNavigate()

  const totalItems = cart.reduce(
    (total, product) =>
      total + (product.quantity || 1),
    0
  )

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <nav className="main-navbar">

      <h2>AgroConnect</h2>

      <ul>
        <li>
          <NavLink to="/" end>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/about">
            About Us
          </NavLink>
        </li>

        <li>
          <NavLink to="/marketplace">
            Marketplace
          </NavLink>
        </li>

        <li>
          <NavLink to="/farming-resources">
            Farming Resources
          </NavLink>
        </li>

        {(!user || user.role === 'farmer') && (
          <li>
            <NavLink to="/dashboard">
              Farmer Dashboard
            </NavLink>
          </li>
        )}

        {user ? (
          <>
            <li>
              <NavLink to="/account">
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
              <NavLink to="/login">
                Login
              </NavLink>
            </li>

            <li>
              <NavLink to="/signup">
                Sign Up
              </NavLink>
            </li>
          </>
        )}

        <li className="cart-nav-item">
          <NavLink to="/cart">
            <span>🛒</span>
            Cart
            <span className="cart-count">
              {totalItems}
            </span>
          </NavLink>
        </li>

      </ul>
    </nav>
  )
}

export default Navbar
