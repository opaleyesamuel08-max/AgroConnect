
import { useState, useEffect, useCallback } from 'react'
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
import StockManager from './components/StockManager.jsx'




import { initialProducts } from './data/products.js'
import './App.css'
import './responsive.css'
import './Release.css'
import Footer from './components/Footer.jsx'
import HomeStory, { HomeBenefits } from './components/HomeStory.jsx'
import PageTitle from './components/PageTitle.jsx'
import './components/CustomerFeatures.css'
import './FarmAtmosphere.css'
import CustomerAccount from './components/CustomerAccount.jsx'
import RecentlyViewed from './components/RecentlyViewed.jsx'
import FarmingResources, { FarmingArticle } from './components/FarmingResources.jsx'
import { About, Contact, FAQ } from './components/HelpPages.jsx'
import { useNotification } from './components/notificationContext.js'

function readStorage(key, fallback) {
  try {
    const savedData = localStorage.getItem(key)
    return savedData ? JSON.parse(savedData) : fallback
  } catch {
    return fallback
  }
}

function App() {
  const notify = useNotification()
  const [recentIds, setRecentIds] = useState(() => {
    const saved = readStorage('agroconnect-recently-viewed', [])
    return Array.isArray(saved) ? [...new Set(saved.map(String))].slice(0, 6) : []
  })

  const [products, setProducts] = useState(() =>
    readStorage('agroconnect-products', initialProducts)
  )

  const [cart, setCart] = useState(() =>
    readStorage('agroconnect-cart', [])
  )

  const [wishlist, setWishlist] = useState(() =>
  readStorage('agroconnect-wishlist', [])
)

  const [orderState, setOrderState] = useState(() => ({
    orders: readStorage('agroconnect-orders', []),
    inventory: readStorage('agroconnect-inventory', {})
  }))
  const { orders, inventory } = orderState

  const [account, setAccount] = useState(() =>
    readStorage('agroconnect-account', null)
  )

  const user = account?.signedIn ? account : null
  const accountHome = user?.role === 'farmer' ? '/dashboard' : '/account'
  const userOrders = user ? orders.filter((order) => order.userId === user.id) : []
  const recentProducts = recentIds
    .map((id) => products.find((product) => String(product.id) === id))
    .filter(Boolean)

  const recordProductView = useCallback((productId) => {
    const id = String(productId)
    setRecentIds((previous) =>
      previous[0] === id ? previous : [id, ...previous.filter((item) => item !== id)].slice(0, 6)
    )
  }, [])

  const clearHistory = () => setRecentIds([])

  useEffect(() => {
    try {
      localStorage.setItem('agroconnect-recently-viewed', JSON.stringify(recentIds))
    } catch {
      // Keep the current session usable when browser storage is unavailable.
    }
  }, [recentIds])

  function saveProfile(profile) {
    setAccount((previous) => ({ ...previous, ...profile }))
    notify('Profile updated.')
  }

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

useEffect(() => {
  localStorage.setItem(
    'agroconnect-inventory',
    JSON.stringify(inventory)
  )
}, [inventory])

  function logout() {
    setAccount((previousAccount) =>
      previousAccount
        ? { ...previousAccount, signedIn: false }
        : null
    )
  }


function toggleWishlist(productId) {
  const id = String(productId)

  notify(wishlist.includes(id) ? 'Product removed from your wishlist.' : 'Product saved to your wishlist.')

  setWishlist((previousWishlist) => {
    if (previousWishlist.includes(id)) {
      return previousWishlist.filter(
        (itemId) => itemId !== id
      )
    }

    return [...previousWishlist, id]
  })
}


function getStock(productId) {

  const exists = products.some(
    (product) => product.id === productId
  )

  if (!exists) {
    return 0
  }

  return inventory[productId] ?? 20
}

function updateStock(productId, quantity) {

  if (user?.role !== 'farmer') {
    return
  }

  if (
    !Number.isSafeInteger(quantity) ||
    quantity < 0 ||
    quantity > 1000000
  ) {
    return
  }

  setOrderState((previous) => ({
    ...previous,
    inventory: { ...previous.inventory, [productId]: quantity }
  }))
  notify('Stock updated.')
}



function addToCart(product, quantity = 1) {

  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    return false
  }

  const existingProduct = cart.find(
    (item) => item.id === product.id
  )

  const currentQuantity = existingProduct
    ? existingProduct.quantity || 1
    : 0

  const availableStock = getStock(product.id)

  if (currentQuantity + quantity > availableStock) {
    return false
  }

  setCart((previousCart) => {

    const existing = previousCart.find(
      (item) => item.id === product.id
    )

    if (existing) {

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

    return [
      ...previousCart,
      { ...product, quantity }
    ]
  })

  notify(`${quantity} x ${product.name} added to your cart.`)
  return true
}



function placeOrder(deliveryInformation) {

  if (!user || cart.length === 0) {
    return null
  }

  const insufficientStock = cart.some(
    (product) => (product.quantity || 1) > getStock(product.id)
  )

  if (insufficientStock) {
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

    status: 'Confirmed (Demo)',
    stockDeducted: true
  }

  setOrderState((previous) => {
    const updatedInventory = { ...previous.inventory }

    for (const item of orderItems) {
      updatedInventory[item.id] =
        (updatedInventory[item.id] ?? 20) - item.quantity
    }

    return {
      orders: [newOrder, ...previous.orders],
      inventory: updatedInventory
    }
  })

  setCart([])
  notify('Demo order placed successfully.')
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
    'Shipped (Demo)': [
      'Delivered (Demo)'
    ],
    'Delivered (Demo)': [],
    'Cancelled (Demo)': []
  }

  const selectedOrder = orders.find((order) => order.id === orderId)
  if (!selectedOrder || !allowedTransitions[selectedOrder.status]?.includes(newStatus)) {
    return
  }

  setOrderState((previous) => {
    const order = previous.orders.find((item) => item.id === orderId)

    if (!order || !allowedTransitions[order.status]?.includes(newStatus)) {
      return previous
    }

    // Older orders have no record of whether checkout deducted stock.
    const restoreStock =
      newStatus === 'Cancelled (Demo)' && order.stockDeducted === true
    const updatedInventory = restoreStock
      ? { ...previous.inventory }
      : previous.inventory

    if (restoreStock) {
      for (const item of order.items) {
        updatedInventory[item.id] =
          (updatedInventory[item.id] ?? 20) + item.quantity
      }
    }

    return {
      orders: previous.orders.map((item) =>
        item.id === orderId ? { ...item, status: newStatus } : item
      ),
      inventory: updatedInventory
    }
  })
  notify(`Order status updated to ${newStatus}.`)
}

  return (
    <>
      <Navbar
        cart={cart}
        user={user}
        logout={logout}
      />

      <PageTitle products={products} />
      <div id="main-content" className="route-content" tabIndex={-1}>
      <Routes>

        {/* HOME PAGE */}

        <Route
          path="/"
          element={
            <>
              <Hero user={user} />
              <HomeBenefits />
              <Categories />
              {recentProducts.length > 0 && (
                <div className="release-shell home-section">
                  <RecentlyViewed products={recentProducts} clearHistory={clearHistory} />
                </div>
              )}

             <Products
                featured
                products={products}
                addToCart={addToCart}
                getStock={getStock}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
              />
              <HomeStory user={user} />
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
        getStock={getStock}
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
      getStock={getStock}
      wishlist={wishlist}
      toggleWishlist={toggleWishlist}
      user={user}
      recordProductView={recordProductView}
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
      getStock={getStock}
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
      getStock={getStock}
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
      getStock={getStock}
    />
  }
/>

{/* ORDER HISTORY */}

<Route
  path="/orders"
  element={
    user ? (
      <Orders orders={userOrders} />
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
      <>
        <FarmerDashboard
          products={products}
          setProducts={setProducts}
          orders={orders}
          updateOrderStatus={updateOrderStatus}
        />

        <StockManager
          products={products}
          getStock={getStock}
          updateStock={updateStock}
        />
      </>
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
              <Navigate to={accountHome} replace />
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
              <Navigate to={accountHome} replace />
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
  element={user ? (
    <CustomerAccount
      key={user.id}
      user={user}
      orders={userOrders}
      savedCount={products.filter((product) => wishlist.includes(String(product.id))).length}
      cartCount={cart.reduce((total, item) => total + (item.quantity || 1), 0)}
      recentProducts={recentProducts}
      clearHistory={clearHistory}
      saveProfile={saveProfile}
      logout={logout}
    />
  ) : <Navigate to="/login" replace />}
/>

<Route path="/about" element={<About />} />
<Route path="/farming-resources" element={<FarmingResources />} />
<Route path="/farming-resources/:slug" element={<FarmingArticle />} />
<Route path="/contact" element={<Contact />} />
<Route path="/faq" element={<FAQ />} />

        {/* PAGE NOT FOUND */}

        <Route
          path="*"
          element={
            <section className="content-page release-error">
              <h1>404 - Page Not Found</h1>
              <p>This page may have moved. Browse the marketplace or head back to the homepage.</p>

              <Link className="primary-link" to="/">
                Return Home
              </Link>
              <Link className="primary-link" to="/marketplace">Explore Marketplace</Link>
            </section>
          }
        />

      </Routes>
      </div>
      <Footer user={user} />
    </>
  )
}

export default App
