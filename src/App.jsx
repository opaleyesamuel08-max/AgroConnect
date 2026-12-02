import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Categories from './components/Categories.jsx' 
import Products from './components/Products.jsx' 
import Cart from './components/Cart.jsx'
import './App.css'
import { useState, useEffect } from 'react'




  
function App() {
 const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem('agroconnect-cart')

  return savedCart ? JSON.parse(savedCart) : []
})
const [currentPage, setCurrentPage] = useState('home')

useEffect(() => {
  localStorage.setItem('agroconnect-cart', JSON.stringify(cart))
}, [cart])

  return (
  <>
    <Navbar cart={cart} setCurrentPage={setCurrentPage} />

    {currentPage === 'home' ? (
      <>
        <Hero />
        <Categories />
        <Products cart={cart} setCart={setCart} />
      </>
    ) : (
      <Cart cart={cart} setCart={setCart} />
    )}
  </>
)

  
    
  }

export default App