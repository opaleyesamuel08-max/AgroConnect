
import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, Link } from 'react-router'

import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Categories from './components/Categories.jsx'
import Products from './components/Products.jsx'
import Cart from './components/Cart.jsx'
import FarmerDashboard from './components/FarmerDashboard.jsx'
import AccountForm from './components/AccountForm.jsx'
import ProductDetails from './components/ProductDetails.jsx'
import Checkout from './components/Checkout.jsx'
import Orders from './components/Orders.jsx'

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

  const [wishlist, setWishlist] = useState(() =>
  readStorage('agroconnect-wishlist', [])
)

const [orders, setOrders] = useState(() =>
  readStorage('agroconnect-orders', [])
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

  useEffect(() => {
  localStorage.setItem(
    'agroconnect-wishlist',
    JSON.stringify(wishlist)
  )
}, [wishlist])

useEffect(() => {
  localStorage.setItem(
    'agroconnect-orders',
    JSON.stringify(orders)
  )
}, [orders])

  function logout() {
    setAccount((previousAccount) =>
      previousAccount
        ? { ...previousAccount, signedIn: false }
        : null
    )
  }


function toggleWishlist(productId) {
  const id = String(productId)

  setWishlist((previousWishlist) => {
    if (previousWishlist.includes(id)) {
      return previousWishlist.filter(
        (itemId) => itemId !== id
      )
    }

    return [...previousWishlist, id]
  })
}

function addToCart(product, quantity = 1) {
  setCart((previousCart) => {
    const existingProduct = previousCart.find(
      (item) => item.id === product.id
    )

    if (existingProduct) {
      return previousCart.map((item) =>
        item.id === product.id
          ? {
              ...item,
              ...product,
              quantity: (item.quantity || 1) + quantity
            }
          : item
      )
    }

    return [...previousCart, { ...product, quantity }]
  })
}


function placeOrder(deliveryInformation) {

  if (!user || cart.length === 0) {
    return null
  }

  const orderId = crypto.randomUUID()

  const orderItems = cart.map((product) => ({
    id: product.id,
    name: product.name,
    image: product.image,
    seller: product.seller,
    price: product.price,
    quantity: product.quantity || 1
  }))

  const totalAmount = orderItems.reduce(
    (total, product) =>
      total + product.price * product.quantity,
    0
  )

  const newOrder = {
    id: orderId,

    reference: `AG-${orderId.slice(0, 8).toUpperCase()}`,

    userId: user.id,

    createdAt: new Date().toISOString(),

    items: orderItems,

    city: deliveryInformation.city,

    state: deliveryInformation.state,

    total: totalAmount,

    status: 'Confirmed (Demo)'
  }

  setOrders((previousOrders) => [
    newOrder,
    ...previousOrders
  ])

  setCart([])

  return orderId
}


function updateOrderStatus(orderId, newStatus) {

  if (user?.role !== 'farmer') {
    return
  }

  const allowedTransitions = {
    'Confirmed (Demo)': [
      'Processing (Demo)',
      'Cancelled (Demo)'
    ],
    'Processing (Demo)': [
      'Shipped (Demo)',
      'Cancelled (Demo)'
    ],
    'Shipped (Demo)': ['Delivered (Demo)'],
    'Delivered (Demo)': [],
    'Cancelled (Demo)': []
  }

  setOrders((previousOrders) =>
    previousOrders.map((order) => {

      if (
        order.id === orderId &&
        allowedTransitions[order.status]?.includes(newStatus)
      ) {
        return {
          ...order,
          status: newStatus
        }
      }

      return order
    })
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
                addToCart={addToCart}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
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
        addToCart={addToCart}
        wishlist={wishlist}
        toggleWishlist={toggleWishlist}
      />
    }
  />

    
{/* PRODUCT DETAILS PAGE */}

<Route
  path="/product/:id"
  element={
    <ProductDetails
      products={products}
      addToCart={addToCart}
      wishlist={wishlist}
      toggleWishlist={toggleWishlist}
    />
  }
/>

{/* WISHLIST PAGE */}

<Route
  path="/wishlist"
  element={
    <Products
      products={products.filter((product) =>
        wishlist.includes(String(product.id))
      )}
      addToCart={addToCart}
      wishlist={wishlist}
      toggleWishlist={toggleWishlist}
      isWishlist={true}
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

{/* CHECKOUT PAGE */}

<Route
  path="/checkout"
  element={
    <Checkout
      cart={cart}
      user={user}
      placeOrder={placeOrder}
    />
  }
/>

{/* ORDER HISTORY */}

<Route
  path="/orders"
  element={
    user ? (
      <Orders
        orders={orders.filter(
          (order) => order.userId === user.id
        )}
      />
    ) : (
      <Navigate to="/login" replace />
    )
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
        orders={orders}
        updateOrderStatus={updateOrderStatus}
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

        
<Route
  path="/account"
  element={
    user ? (
      <section className="content-page">

        <h1>Welcome, {user.name}!</h1>

        <p>Email: {user.email}</p>

        <p>Account type: {user.role}</p>

        <div className="account-quick-actions">

          <Link
            className="primary-link"
            to="/orders"
          >
            📦 My Orders
          </Link>

          <Link
            className="primary-link"
            to="/wishlist"
          >
            ♡ My Wishlist
          </Link>

          <Link
            className="primary-link"
            to="/cart"
          >
            🛒 My Cart
          </Link>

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

        </div>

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
