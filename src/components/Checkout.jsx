import { productPhoto, formatNaira } from '../data/productPresentation.js'

import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'

function Checkout({ cart, user, placeOrder, getStock }) {
  const submitting = useRef(false)
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: user?.name || '',
    address: '',
    city: '',
    state: ''
  })

  const [error, setError] = useState('')

  const totalAmount = cart.reduce(
    (total, product) =>
      total + product.price * (product.quantity || 1),
    0
  )

  function handleChange(e) {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (submitting.current || cart.length === 0 || !user) return
    setError('')

    const { name, address, city, state } = formData

    if (
      !name.trim() ||
      !address.trim() ||
      !city.trim() ||
      !state.trim()
    ) {
      setError('Please complete all delivery information.')
      return
    }

    const unavailable = cart.filter((item) => (item.quantity || 1) > getStock(item.id))
    if (unavailable.length > 0) {
      const names = unavailable.map((item) => item.name + ' (' + getStock(item.id) + ' available)')
      setError('Reduce quantities or remove these items before checking out: ' + names.join(', ') + '.')
      return
    }

    submitting.current = true
    const orderId = placeOrder({
      city: city.trim(),
      state: state.trim()
    })

    if (!orderId) {
      submitting.current = false
      setError(
        'Unable to place your order. Please check available stock and review your shopping cart.'
      )
      return
    }

    navigate('/orders', {
      replace: true,
      state: { placedOrderId: orderId }
    })
  }

  if (cart.length === 0) {
    return (
      <section className="content-page">
        <h1>Your cart is empty</h1>
        <p>Add products before checking out.</p>

        <Link className="primary-link" to="/marketplace">
          Explore Marketplace
        </Link>
      </section>
    )
  }

  if (!user) {
    return (
      <section className="content-page">
        <h1>Sign In to Checkout</h1>

        <p>
          Please sign in before placing your order.
          Your shopping cart will remain saved.
        </p>

        <Link className="primary-link" to="/login">
          Login
        </Link>

        <p>
          Don't have an account?{' '}
          <Link to="/signup">Sign Up</Link>
        </p>
      </section>
    )
  }

  return (
    <section className="checkout-page">

      <div className="checkout-heading">
        <h1>Checkout</h1>
        <p>Complete your order and delivery information.</p>
      </div>

      <form
        className="checkout-layout"
        onSubmit={handleSubmit}
      >

        <div className="checkout-form-card">

          <h2>Delivery Information</h2>

          <p className="checkout-demo-note">
            Use fictional information for this demo.
            No real delivery will occur.
          </p>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <div className="checkout-fields">

            <div className="form-group">
              <label htmlFor="delivery-name">
                Full Name
              </label>

              <input
                id="delivery-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="delivery-address">
                Delivery Address
              </label>

              <textarea
                id="delivery-address"
                name="address"
                placeholder="Enter a fictional delivery address"
                value={formData.address}
                onChange={handleChange}
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="delivery-city">City</label>

              <input
                id="delivery-city"
                type="text"
                name="city"
                placeholder="e.g. Ibadan"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="delivery-state">State</label>

              <input
                id="delivery-state"
                type="text"
                name="state"
                placeholder="e.g. Oyo"
                value={formData.state}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="payment-option">

            <h3>Payment Method</h3>

            <p>Demo Payment</p>

            <small>
              No real payment or card details are required.
            </small>

          </div>

        </div>

        <div className="checkout-order-card">

          <h2>Order Summary</h2>

          {cart.map((product) => (

            <div
              className="checkout-product"
              key={product.id}
            >

              <img
                src={productPhoto(product)}
                alt={product.name} loading="lazy"
              />

              <div>
                <h4>{product.name}</h4>
                <p>Quantity: {product.quantity || 1}</p>
              </div>

              <strong>
                {formatNaira(product.price * (product.quantity || 1))}
              </strong>

            </div>

          ))}

          <div className="checkout-total-row">
            <span>Subtotal</span>
            <strong>{formatNaira(totalAmount)}</strong>
          </div>

          <div className="checkout-total-row">
            <span>Delivery Fee (Demo)</span>
            <strong>₦0</strong>
          </div>

          <div className="checkout-final-total">
            <span>Total Amount</span>
            <strong>{formatNaira(totalAmount)}</strong>
          </div>

          <button
            type="submit"
            className="place-order-button"
          >
            Place Demo Order
          </button>

          <Link
            className="checkout-back-link"
            to="/cart"
          >
            Return to Shopping Cart
          </Link>

        </div>

      </form>

    </section>
  )
}

export default Checkout
