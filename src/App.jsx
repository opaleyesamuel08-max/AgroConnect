
import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, Link } from 'react-router'

import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Categories from './components/Categories.jsx'
import Products from './components/Products.jsx'
import Cart from './components/Cart.jsx'
import FarmerDashboard from './components/FarmerDashboard.jsx'
import AccountForm from './components/AccountForm.jsx'

import { initialProducts } from './data/products.js'
import './App.css'
import './responsive.css'

function readStorage(key, fallback) {
  try {
    const savedData = localStorage.getItem(key)
    return savedData ? JSON.parse(savedData) : fallback
  } catch {
    return fallback
  }
}

function App() {

  const [products, setProducts] = useState(() =>
    readStorage('agroconnect-products', initialProducts)
  )

  const [cart, setCart] = useState(() =>
    readStorage('agroconnect-cart', [])
  )

  const [account, setAccount] = useState(() =>
    readStorage('agroconnect-account', null)
  )

  const user = account?.signedIn ? account : null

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

  useEffect(() => {
    localStorage.setItem(
      'agroconnect-account',
      JSON.stringify(account)
    )
  }, [account])

  function logout() {
    setAccount((previousAccount) =>
      previousAccount
        ? { ...previousAccount, signedIn: false }
        : null
    )
  }

  return (
    <>
      <Navbar
        cart={cart}
        user={user}
        logout={logout}
      />

      <Routes>

        {/* HOME PAGE */}

        <Route
          path="/"
          element={
            <>
              <Hero />
              <Categories />

              <Products
                products={products}
                cart={cart}
                setCart={setCart}
              />
            </>
          }
        />

        {/* MARKETPLACE */}

        <Route
          path="/marketplace"
          element={
            <Products
              products={products}
              cart={cart}
              setCart={setCart}
            />
          }
        />

        {/* SHOPPING CART */}

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              setCart={setCart}
            />
          }
        />

        {/* FARMER DASHBOARD */}

        <Route
          path="/dashboard"
          element={
            !user ? (
              <Navigate to="/login" replace />
            ) : user.role === 'farmer' ? (
              <FarmerDashboard
                products={products}
                setProducts={setProducts}
              />
            ) : (
              <Navigate to="/account" replace />
            )
          }
        />

        {/* REGISTRATION */}

        <Route
          path="/signup"
          element={
            user ? (
              <Navigate to="/account" replace />
            ) : (
              <AccountForm
                key="signup"
                mode="signup"
                account={account}
                setAccount={setAccount}
              />
            )
          }
        />

        {/* LOGIN */}

        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/account" replace />
            ) : (
              <AccountForm
                key="login"
                mode="login"
                account={account}
                setAccount={setAccount}
              />
            )
          }
        />

        {/* CUSTOMER ACCOUNT */}

        <Route
          path="/account"
          element={
            user ? (
              <section className="content-page">
                <h1>Welcome, {user.name}!</h1>

                <p>Email: {user.email}</p>
                <p>Account type: {user.role}</p>

                <Link
                  className="primary-link"
                  to={
                    user.role === 'farmer'
                      ? '/dashboard'
                      : '/marketplace'
                  }
                >
                  {user.role === 'farmer'
                    ? 'Manage Products'
                    : 'Start Shopping'}
                </Link>
              </section>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* ABOUT US */}

        <Route
          path="/about"
          element={
            <section className="content-page">
              <h1>About AgroConnect</h1>
              <p>
                AgroConnect is an agricultural marketplace
                designed to connect farmers and customers
                across Nigeria.
              </p>
              <p>
                Our goal is to make agricultural produce
                easier to discover, buy and sell.
              </p>
            </section>
          }
        />

        {/* FARMING RESOURCES */}

        <Route
          path="/farming-resources"
          element={
            <section className="content-page">
              <h1>Farming Resources</h1>
              <p>
                Explore agricultural knowledge, farming
                techniques and business resources.
              </p>
              <p>Our resource library is under development.</p>
            </section>
          }
        />

        {/* PAGE NOT FOUND */}

        <Route
          path="*"
          element={
            <section className="content-page">
              <h1>404 - Page Not Found</h1>
              <p>The page you requested does not exist.</p>

              <Link className="primary-link" to="/">
                Return Home
              </Link>
            </section>
          }
        />

      </Routes>
    </>
  )
}

export default App
