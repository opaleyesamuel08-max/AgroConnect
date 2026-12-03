
import { useState, useEffect } from 'react'

import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Categories from './components/Categories.jsx'
import Products from './components/Products.jsx'
import Cart from './components/Cart.jsx'
import FarmerDashboard from './components/FarmerDashboard.jsx'

import { initialProducts } from './data/products.js'

import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const [products, setProducts] = useState(() => {
    try {
      const savedProducts = localStorage.getItem('agroconnect-products')

      return savedProducts
        ? JSON.parse(savedProducts)
        : initialProducts
    } catch {
      return initialProducts
    }
  })

  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('agroconnect-cart')

      return savedCart ? JSON.parse(savedCart) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(
      'agroconnect-products',
      JSON.stringify(products)
    )
  }, [products])

  useEffect(() => {
    localStorage.setItem(
      'agroconnect-cart',
      JSON.stringify(cart)
    )
  }, [cart])

  return (

    
    <>
      <Navbar
        cart={cart}
        setCurrentPage={setCurrentPage}
      />

      {currentPage === 'home' && (
        <>
          <Hero />
          <Categories />

          <Products
            products={products}
            cart={cart}
            setCart={setCart}
          />
        </>
      )}

      {currentPage === 'marketplace' && (
  <Products
    products={products}
    cart={cart}
    setCart={setCart}
  />
)}

      {currentPage === 'cart' && (
        <Cart
          cart={cart}
          setCart={setCart}
        />
      )}

      {currentPage === 'dashboard' && (
        <FarmerDashboard
          products={products}
          setProducts={setProducts}
        />
      )}
    </>
  )
}

export default App
