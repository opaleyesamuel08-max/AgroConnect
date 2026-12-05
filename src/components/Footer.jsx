import { Link } from 'react-router'
import Brand from './Brand.jsx'

const copyrightYear = new Date().getFullYear()

export default function Footer({ user }) {
  return (
    <footer className="release-footer">
      <div className="release-shell footer-grid">
        <div>
          <Brand />
          <p>A demonstration marketplace for Nigerian produce and the farmers who grow it.</p>
        </div>
        <nav aria-label="Explore">
          <h2>Explore</h2>
          <Link to="/marketplace">Marketplace</Link>
          <Link to="/about">About us</Link>
          <Link to="/farming-resources">Farming resources</Link>
        </nav>
        <nav aria-label="Support">
          <h2>Support</h2>
          <Link to="/faq">Frequently asked questions</Link>
          <Link to="/contact">Contact us</Link>
        </nav>
        <nav aria-label="Your account">
          <h2>Account</h2>
          {user ? (
            <><Link to="/account">My account</Link><Link to="/orders">My orders</Link></>
          ) : (
            <><Link to="/login">Log in</Link><Link to="/signup">Create demo account</Link></>
          )}
          <Link to="/wishlist">Wishlist</Link>
          {user?.role === 'farmer' && <Link to="/dashboard">Farmer dashboard</Link>}
        </nav>
      </div>
      <div className="release-shell footer-bottom">
        <small>© {copyrightYear} AgroConnect</small>
        <small>Frontend demonstration. No payments or deliveries.</small>
      </div>
    </footer>
  )
}
