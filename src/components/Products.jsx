
import { useState } from 'react'

function Products({ products, cart, setCart }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.seller.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory =
      selectedCategory === 'all' ||
      product.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  function addToCart(product) {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      )

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        )
      }

      return [...previousCart, { ...product, quantity: 1 }]
    })
  }

  return (
    <section className="products">
      <div className="products-heading">
        <h2>Explore Our Marketplace</h2>
        <p>Discover fresh produce directly from trusted farmers.</p>
      </div>

      <div className="marketplace-controls">
        <input
          type="text"
          placeholder="Search products or farmers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="Vegetables">Vegetables</option>
          <option value="Grains">Grains</option>
          <option value="Fruits">Fruits</option>
          <option value="Livestock">Livestock</option>
        </select>
      </div>

      <div className="marketplace-results">
        <p>
          Showing {filteredProducts.length} of {products.length} products
        </p>
      </div>

      <div className="product-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="product-category">
                  {product.category}
                </span>
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>

                <p className="product-description">
                  {product.description}
                </p>

                <p className="product-seller">
                  Seller: {product.seller}
                </p>

                <div className="product-bottom">
                  <strong className="product-price">
                    ₦{product.price.toLocaleString()}
                  </strong>

                  <button onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-products">
            <h3>No products found</h3>
            <p>Try searching for something else.</p>
            <button
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('all')
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default Products
