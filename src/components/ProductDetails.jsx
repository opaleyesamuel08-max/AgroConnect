import { productPhoto, formatNaira } from '../data/productPresentation.js'

import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import ProductExtras from './ProductExtras.jsx'

function ProductDetailsContent({
  products,
  addToCart,
  getStock,
  wishlist,
  toggleWishlist,
  user,
  recordProductView
}) {

  const { id } = useParams()

  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  const product = products.find(
    (item) => String(item.id) === id
  )

  const productId = product?.id

  useEffect(() => {
    if (productId != null) recordProductView(productId)
  }, [productId, recordProductView])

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
  const availableStock = getStock(product.id)

  function handleAddToCart() {

  const added = addToCart(product, quantity)

  setMessage(added ? '' : 'Not enough stock available for this quantity.')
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
            src={productPhoto(product)}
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
            {formatNaira(product.price)}
          </h2>

          <p className="details-description">
            {product.description}
          </p>

          <p className={`stock-label ${
  availableStock === 0
    ? 'out'
    : availableStock <= 5
      ? 'low'
      : ''
}`}>

  {availableStock === 0
    ? 'Currently Out of Stock'
    : `${availableStock} units available`}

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
                disabled={quantity >= availableStock}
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
              {formatNaira(totalPrice)}
            </strong>
          </div>

          <div className="details-actions">
<button
  className="details-add-button"
  disabled={
    availableStock === 0 ||
    quantity > availableStock
  }
  onClick={handleAddToCart}
>
  {availableStock === 0
    ? 'Out of Stock'
    : '🛒 Add to Cart'}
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
      <ProductExtras
  key={product.id}
  product={product}
  products={products}
  user={user}
/>

    </section>
  )
}

function ProductDetails(props) {

  const { id } = useParams()

  return (
    <ProductDetailsContent
      key={id}
      {...props}
    />
  )
}

export default ProductDetails