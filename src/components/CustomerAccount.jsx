import { formatNaira } from '../data/productPresentation.js'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import RecentlyViewed from './RecentlyViewed.jsx'

export default function CustomerAccount({ user, saveProfile, logout, orders, savedCount, cartCount, recentProducts, clearHistory }) {
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [error, setError] = useState('')
  const total = orders.filter((order) => order.status !== 'Cancelled (Demo)')
    .reduce((sum, order) => sum + order.total, 0)

  function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name').trim()
    const email = data.get('email').trim().toLowerCase()
    if (!name || !email) {
      setError('Enter your name and email.')
      return
    }
    saveProfile({ name, email })
    setEditing(false)
  }

  return (
    <section className="content-page customer-page">
      <h1>My Account</h1>
      <p>Frontend demo account saved in this browser.</p>
      <dl className="customer-grid account-stats">
        <div><dt>Name</dt><dd>{user.name}</dd></div>
        <div><dt>Email</dt><dd>{user.email}</dd></div>
        <div><dt>Account type</dt><dd>{user.role}</dd></div>
        <div><dt>Total orders</dt><dd>{orders.length}</dd></div>
        <div><dt>Non-cancelled demo order value</dt><dd>{formatNaira(total)}</dd></div>
        <div><dt>Saved products</dt><dd>{savedCount}</dd></div>
        <div><dt>Cart items</dt><dd>{cartCount}</dd></div>
      </dl>
      <div className="account-quick-actions">
        <Link className="primary-link" to="/orders">My Orders</Link>
        <Link className="primary-link" to="/wishlist">Wishlist</Link>
        <Link className="primary-link" to="/marketplace">Marketplace</Link>
        <Link className="primary-link" to="/cart">My Cart</Link>
        {user.role === 'farmer' && <Link className="primary-link" to="/dashboard">Farmer Dashboard</Link>}
        <button type="button" onClick={() => { setError(''); setEditing(!editing) }}>
          {editing ? 'Cancel Editing' : 'Edit Profile'}
        </button>
        <button type="button" onClick={() => { logout(); navigate('/login', { replace: true }) }}>Log Out</button>
      </div>
      {editing && (
        <form className="customer-form customer-section" onSubmit={submit}>
          <h2>Edit Profile</h2>
          <label>Full name<input name="name" autoComplete="name" defaultValue={user.name} required maxLength={80} /></label>
          <label>Email<input name="email" type="email" autoComplete="email" defaultValue={user.email} required maxLength={254} /></label>
          {error && <p role="alert">{error}</p>}
          <button type="submit">Save Profile</button>
        </form>
      )}
      <RecentlyViewed products={recentProducts} clearHistory={clearHistory} />
    </section>
  )
}
