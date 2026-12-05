import { productPhoto, formatNaira } from '../data/productPresentation.js'

import { Link } from 'react-router'
import { useNotification } from './notificationContext.js'

function Cart({ cart, setCart, getStock }) {
  const notify = useNotification()

  const totalItems = cart.reduce(
    (total, product) =>
      total + (product.quantity || 1),
    0
  )

  const totalAmount = cart.reduce(
    (total, product) =>
      total + product.price * (product.quantity || 1),
    0
  )

  function increaseQuantity(productId) {
    setCart((previousCart) =>
      previousCart.map((product) =>
        product.id === productId &&
        (product.quantity || 1) < getStock(productId)
          ? {
              ...product,
              quantity: (product.quantity || 1) + 1
            }
          : product
      )
    )
  }

  function decreaseQuantity(productId) {
    const product = cart.find((item) => item.id === productId)
    if (product && (product.quantity || 1) === 1) {
      removeProduct(productId)
      return
    }
    setCart((previousCart) =>
      previousCart
        .map((product) =>
          product.id === productId
            ? {
                ...product,
                quantity: (product.quantity || 1) - 1
              }
            : product
        )
        .filter((product) =>
          (product.quantity ?? 1) > 0
        )
    )
  }

  function removeProduct(productId) {
    const product = cart.find((item) => item.id === productId)
    if (!product) return
    notify(`${product.name} removed from your cart.`)
    setCart((previousCart) =>
      previousCart.filter(
        (product) => product.id !== productId
      )
    )
  }

  return (
    <section className="cart">

      <div className="cart-heading">

        <h2>Your Shopping Cart</h2>

        <p>
          Review your selected agricultural produce.
        </p>

      </div>

      {cart.length === 0 ? (

        <div className="empty-cart">

          <span>🛒</span>

          <h3>Your cart is empty</h3>

          <p>Discover fresh produce in our marketplace.</p>

          <Link
            className="primary-link"
            to="/marketplace"
          >
            Continue Shopping
          </Link>

        </div>

      ) : (

        <>

          <p className="cart-items-count">
            You have {totalItems} items in your cart.
          </p>

          <div className="cart-layout">

            <div className="cart-items">

              {cart.map((product) => (

                <div
                  className="cart-item"
                  key={product.id}
                >

                  <img
                    src={productPhoto(product)}
                    alt={product.name} loading="lazy"
                  />

                  <div className="cart-product-info">

                    <Link
                      className="product-title-link"
                      to={`/product/${product.id}`}
                    >
                      <h3>{product.name}</h3>
                    </Link>

                    <p className="cart-price">
                      {formatNaira(product.price)}
                    </p>

                    <div className="quantity-controls">

                      <button
                        aria-label={`Decrease ${product.name} quantity`}
                        onClick={() =>
                          decreaseQuantity(product.id)
                        }
                      >
                        −
                      </button>

                      <span>
                        {product.quantity || 1}
                      </span>

                      <button
                        aria-label={`Increase ${product.name} quantity`}
                        disabled={
  (product.quantity || 1) >= getStock(product.id)
}
                        onClick={() =>
                          increaseQuantity(product.id)
                        }
                      >
                        +
                      </button>

                    </div>

                  </div>

                  <div className="cart-item-actions">

                    <strong>
                      {formatNaira(product.price * (product.quantity || 1))}
                    </strong>

                    <button
                      className="remove-cart-item"
                      onClick={() =>
                        removeProduct(product.id)
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>

            <div className="cart-summary">

              <h3>Order Summary</h3>

              <div className="summary-row">

                <span>Total Items</span>
                <strong>{totalItems}</strong>

              </div>

              <div className="summary-row">

                <span>Subtotal</span>

                <strong>
                  {formatNaira(totalAmount)}
                </strong>

              </div>

              <div className="summary-row grand-total">

                <span>Total Amount</span>

                <strong>
                  {formatNaira(totalAmount)}
                </strong>

              </div>

              <Link
                className="checkout-button cart-checkout-link"
                to="/checkout"
              >
                Proceed to Checkout
              </Link>

              <p className="checkout-note">
                No real payment is required.
              </p>

            </div>

          </div>

        </>

      )}

    </section>
  )
}

export default Cart
