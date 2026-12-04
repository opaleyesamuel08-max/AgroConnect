
import { useState } from 'react'
import { Link, useParams } from 'react-router'

function ProductDetails({
  products,
  addToCart,
  wishlist,
  toggleWishlist
}) {

  const { id } = useParams()

  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  const product = products.find(
    (item) => String(item.id) === id
  )

  if (!product) {
    return (
      <section className="content-page">

        <h1>Product Not Found</h1>

        <p>
          This product may have been removed
          from the marketplace.
        </p>

        <Link
          className="primary-link"
          to="/marketplace"
        >
          Return to Marketplace
        </Link>

      </section>
    )
  }

  const isSaved = wishlist.includes(
    String(product.id)
  )

  const totalPrice = product.price * quantity

  function handleAddToCart() {
    addToCart(product, quantity)

    setMessage(
      `${quantity} × ${product.name} added to your cart!`
    )
  }

  return (
    <section className="product-details-page">

      <div className="product-breadcrumb">

        <Link to="/">Home</Link>

        <span>/</span>

        <Link to="/marketplace">
          Marketplace
        </Link>

        <span>/</span>

        <span>{product.name}</span>

      </div>

      <div className="product-details-layout">

        <div className="details-image">

          <img
            src={product.image}
            alt={product.name}
          />

          <span className="details-category">
            {product.category}
          </span>

        </div>

        <div className="details-content">

          <span className="details-label">
            AGROCONNECT MARKETPLACE
          </span>

          <h1>{product.name}</h1>

          <h2 className="details-price">
            ₦{product.price.toLocaleString()}
          </h2>

          <p className="details-description">
            {product.description}
          </p>

          <div className="seller-information">

            <span className="seller-avatar">
              🌱
            </span>

            <div>
              <small>Sold by</small>
              <h3>{product.seller}</h3>
              <p>AgroConnect farmer</p>
            </div>

          </div>

          <div className="details-quantity">

            <h3>Select Quantity</h3>

            <div className="quantity-controls">

              <button
                aria-label="Decrease quantity"
                disabled={quantity === 1}
                onClick={() =>
                  setQuantity((previous) =>
                    Math.max(1, previous - 1)
                  )
                }
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                aria-label="Increase quantity"
                onClick={() =>
                  setQuantity((previous) => previous + 1)
                }
              >
                +
              </button>

            </div>

          </div>

          <div className="details-total">
            <span>Total Price</span>

            <strong>
              ₦{totalPrice.toLocaleString()}
            </strong>
          </div>

          <div className="details-actions">

            <button
              className="details-add-button"
              onClick={handleAddToCart}
            >
              🛒 Add to Cart
            </button>

            <button
              className="details-save-button"
              aria-pressed={isSaved}
              onClick={() =>
                toggleWishlist(product.id)
              }
            >
              {isSaved
                ? '♥ Saved to Wishlist'
                : '♡ Save to Wishlist'}
            </button>

          </div>

          {message && (
            <div
              className="shopping-message"
              role="status"
            >
              {message}
            </div>
          )}

          <Link
            className="details-cart-link"
            to="/cart"
          >
            View Shopping Cart →
          </Link>

        </div>

      </div>

    </section>
  )
}

export default ProductDetails
