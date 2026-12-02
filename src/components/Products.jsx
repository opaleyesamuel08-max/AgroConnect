import { useState } from 'react'


function Products({ cart, setCart }) {
    const [searchTerm, setSearchTerm] = useState('')
const [selectedCategory, setSelectedCategory] = useState('all')
    const products= [
        {
            id: 1,
            name: 'Fresh Tomatoes',
            price: 3500,
            seller: 'Aliu Malam',
            description: 'Fresh and juicy tomatoes from local farms.',
           image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=600&q=80'
        },

        {
            id: 2,
            name: 'Fresh Maize',
            price: 2500,
            seller: 'Aisha Bello',
            description: 'Fresh and high-quality maize from trusted farmers.',
            image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80'
        },

        {
            id: 3,
            name: 'Bananas',
            price: 1500,
            seller: 'Baba Musa',
            description: 'Fresh and sweet bananas from local plantations.',
            image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80'
        },

    ]

    const filteredProducts = products.filter((product) => {
  const matchesSearch = product.name
    .toLowerCase()
    .includes(searchTerm.toLowerCase())

  const matchesCategory =
    selectedCategory === 'all' ||
    product.category === selectedCategory

  return matchesSearch && matchesCategory
})
    function addToCart(product) {
  setCart([...cart, product])
}

    return(
        <section className='products'>
            <h2>Featured Products</h2>
            <p>Items in cart: {cart.length}</p>
            <h2> Discover quality produce from trusted farmers</h2>

            <input
            type="text"
            placeholder="Search for products..."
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
            
            <div className='product-list'>
                {products.map((product) => (
                    <div className="product-card" key={product.id}>
  <img src={product.image} alt={product.name} />

  <div className="product-info">
    <h3>{product.name}</h3>

    <p className="product-description">
      {product.description}
    </p>

    <p className="product-price">
      ₦{product.price.toLocaleString()}
    </p>

    <span>{product.seller}</span>

    <button onClick={() => addToCart(product)}>Add to Cart</button>
  </div>
</div>
                ))}
            </div>  





        </section>
    )
}

export default Products