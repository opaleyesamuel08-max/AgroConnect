import { productPhoto, formatNaira } from '../data/productPresentation.js'

import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'

const featuredIds = [1, 7, 10, 13]

function Products({
  products,
  addToCart,
  getStock,
  wishlist,
  toggleWishlist,
  isWishlist = false,
  featured = false
}) {

  const [params, setParams] = useSearchParams()
  const searchTerm = featured ? '' : params.get('q') ?? ''
  const selectedCategory = featured ? 'all' : params.get('category') ?? 'all'
  const sortOption = featured ? 'default' : params.get('sort') ?? 'default'
  const hasFilters = Boolean(searchTerm || selectedCategory !== 'all' || sortOption !== 'default')
  const [message, setMessage] = useState('')

  const filteredProducts = products.filter((product) => {

    const search = searchTerm.trim().toLowerCase()

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search) ||
      product.seller.toLowerCase().includes(search)

    const matchesCategory =
      selectedCategory === 'all' ||
      product.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'low-high') {
      return a.price - b.price
    }

    if (sortOption === 'high-low') {
      return b.price - a.price
    }

    if (sortOption === 'name') {
      return a.name.localeCompare(b.name)
    }

    return 0
  })

  const visibleProducts = featured
    ? [
        ...featuredIds.map((id) => products.find((product) => product.id === id)).filter(Boolean),
        ...products.filter((product) => !featuredIds.includes(product.id))
      ].slice(0, 4)
    : sortedProducts
  const Heading = featured ? 'h2' : 'h1'

  function updateFilter(key, value, defaultValue, replace = false) {
    const next = new URLSearchParams(params)
    if (value === defaultValue) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace, preventScrollReset: true })
  }

  function clearFilters() {
    const next = new URLSearchParams(params)
    for (const key of ['q', 'category', 'sort']) next.delete(key)
    setParams(next, { preventScrollReset: true })
  }

  function handleAddToCart(product) {
    setMessage(addToCart(product) ? '' : 'You cannot add more than the available stock.')
  }

  return (
    <section className={featured ? "products release-shell home-section" : "products release-shell"}>

      <div className={featured ? "release-section-heading" : "products-heading"}>
        <div>

        <Heading>
          {featured ? 'Featured produce' : isWishlist
            ? 'My Wishlist'
            : 'Explore Our Marketplace'}
        </Heading>

        <p>
          {featured ? 'Browse a selection from the demo marketplace.' : isWishlist
            ? 'Your favourite agricultural products in one place.'
            : 'Discover fresh produce directly from trusted farmers.'}
        </p>

        </div>
        {featured && <Link to="/marketplace">View marketplace</Link>}
      </div>

      {message && (
        <div className="shopping-message" role="status">
          <span>✓ {message}</span>

          <button
            aria-label="Dismiss message"
            onClick={() => setMessage('')}
          >
            ×
          </button>
        </div>
      )}

      {!featured && products.length > 0 && (
        <div className="marketplace-controls">

          <input
            type="search"
            placeholder="Search products or farmers..."
            aria-label="Search products"
            value={searchTerm}
            onChange={(e) => updateFilter('q', e.target.value, '', true)}
          />

          <select
            aria-label="Filter by category"
            value={selectedCategory}
            onChange={(e) =>
              updateFilter('category', e.target.value, 'all')
            }
          >
            <option value="all">All Categories</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Grains">Grains</option>
            <option value="Fruits">Fruits</option>
            <option value="Livestock">Livestock</option>
          </select>

          <select
            aria-label="Sort products"
            value={sortOption}
            onChange={(e) =>
              updateFilter('sort', e.target.value, 'default')
            }
          >
            <option value="default">Sort By</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>

        </div>
      )}

      {hasFilters && <button type="button" onClick={clearFilters}>Clear Filters</button>}

      {!featured && <div className="marketplace-results">
        <p>
          Showing {sortedProducts.length} of {products.length} products
        </p>
      </div>}

      <div className="product-list">

        {visibleProducts.map((product) => {

          const isSaved = wishlist.includes(
            String(product.id)
          )

          return (
            <article
              className="product-card"
              key={product.id}
            >

              <div className="product-image">

                <Link
                  to={`/product/${product.id}`}
                  className="product-image-link"
                >
                  <img
                    src={productPhoto(product)}
                    alt={product.name}
                    loading="lazy"
                  />
                </Link>

                <span className="product-category">
                  {product.category}
                </span>

                <button
                  type="button"
                  className={`wishlist-heart ${
                    isSaved ? 'saved' : ''
                  }`}
                  onClick={() =>
                    toggleWishlist(product.id)
                  }
                  aria-pressed={isSaved}
                  aria-label={
                    isSaved
                      ? `Remove ${product.name} from wishlist`
                      : `Save ${product.name} to wishlist`
                  }
                >
                  {isSaved ? '♥' : '♡'}
                </button>

              </div>

              <div className="product-info">

                <Link
                  className="product-title-link"
                  to={`/product/${product.id}`}
                >
                  <h3>{product.name}</h3>
                </Link>

                <p className="product-description">
                  {product.description}
                </p>

                <p className="product-seller">
                  Seller: {product.seller}
                </p>

                <strong className="product-price">
                  {formatNaira(product.price)}
                </strong>

                <p className={`stock-label ${
  getStock(product.id) === 0
    ? 'out'
    : getStock(product.id) <= 5
      ? 'low'
      : ''
}`}>

  {getStock(product.id) === 0
    ? 'Out of Stock'
    : `${getStock(product.id)} units available`}

</p>

                <div className="product-card-actions">

                  <Link
                    className="view-product-button"
                    to={`/product/${product.id}`}
                  >
                    View Details
                  </Link>

                  <button
  className="product-add-button"
  disabled={getStock(product.id) === 0}
  onClick={() => handleAddToCart(product)}
>
  {getStock(product.id) === 0
    ? 'Out of Stock'
    : 'Add to Cart'}
</button>

                </div>

              </div>

            </article>
          )
        })}

        {sortedProducts.length === 0 && (
          <div className="no-products">

            <span className="empty-product-icon">
              {isWishlist ? '♡' : '🔍'}
            </span>

            <h3>
              {isWishlist && products.length === 0
                ? 'Your wishlist is empty'
                : 'No products found'}
            </h3>

            <p>
              {isWishlist && products.length === 0
                ? 'Save products you love by tapping the heart icon.'
                : featured ? 'Explore the marketplace for available listings.' : 'Try another search or change your filters.'}
            </p>

            {isWishlist && products.length === 0 ? (
              <Link
                className="primary-link"
                to="/marketplace"
              >
                Explore Marketplace
              </Link>
            ) : null}

          </div>
        )}

      </div>

    </section>
  )
}

export default Products
