
import { useState } from 'react'

function Cart({ cart, setCart }) {
  const [orderPlaced, setOrderPlaced] = useState(false)

  const totalItems = cart.reduce(
    (total, product) => total + (product.quantity || 1),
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
        product.id === productId
          ? { ...product, quantity: (product.quantity || 1) + 1 }
          : product
      )
    )
  }

  function decreaseQuantity(productId) {
    setCart((previousCart) =>
      previousCart
        .map((product) =>
          product.id === productId
            ? { ...product, quantity: (product.quantity || 1) - 1 }
            : product
        )
        .filter((product) => product.quantity > 0)
    )
  }

  function removeProduct(productId) {
    setCart((previousCart) =>
      previousCart.filter((product) => product.id !== productId)
    )
  }

  function handleCheckout() {
    setOrderPlaced(true)
    setCart([])
  }

  return (
    <section className="cart">
      <div className="cart-heading">
        <h2>Your Shopping Cart</h2>
        <p>Review your selected farm produce before checkout.</p>
      </div>

      {orderPlaced ? (
        <div className="order-success">
          <span>✓</span>
          <h3>Order placed successfully!</h3>
          <p>
            Thank you for shopping with AgroConnect.
            This is a frontend demonstration; no real payment was made.
          </p>
          <button onClick={() => setOrderPlaced(false)}>
            Continue Shopping
          </button>
        </div>
      ) : cart.length === 0 ? (
        <div className="empty-cart">
          <span>🛒</span>
          <h3>Your cart is empty</h3>
          <p>You haven't added any products yet.</p>
        </div>
      ) : (
        <>
          <p className="cart-items-count">
            You have {totalItems} items in your cart.
          </p>

          <div className="cart-layout">
            <div className="cart-items">
              {cart.map((product) => (
                <div className="cart-item" key={product.id}>
                  <img src={product.image} alt={product.name} />

                  <div className="cart-product-info">
                    <h3>{product.name}</h3>
                    <p className="cart-price">
                      ₦{product.price.toLocaleString()}
                    </p>

                    <div className="quantity-controls">
                      <button
                        onClick={() => decreaseQuantity(product.id)}
                        aria-label={`Decrease ${product.name} quantity`}
                      >
                        −
                      </button>

                      <span>{product.quantity || 1}</span>

                      <button
                        onClick={() => increaseQuantity(product.id)}
                        aria-label={`Increase ${product.name} quantity`}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-actions">
                    <strong>
                      ₦{(
                        product.price * (product.quantity || 1)
                      ).toLocaleString()}
                    </strong>

                    <button
                      className="remove-cart-item"
                      onClick={() => removeProduct(product.id)}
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
                <strong>₦{totalAmount.toLocaleString()}</strong>
              </div>

              <div className="summary-row grand-total">
                <span>Total Amount</span>
                <strong>₦{totalAmount.toLocaleString()}</strong>
              </div>

              <button
                className="checkout-button"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>

              <p className="checkout-note">
                Demo checkout only. No real payment is processed.
              </p>
            </div>
          </div>
        </>
      )}
    </section>
  )
}

export default Cart
