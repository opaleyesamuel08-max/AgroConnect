function Navbar({ cart, setCurrentPage }) {
    return (
        <nav className='navbar'>
            <h2 className= 'logo'>AgroConnect</h2>
            
  


            <ul className='nav-links'>
                <li>
  <a href="/" onClick={(e) => {
    e.preventDefault()
    setCurrentPage('home')
  }}>
    Home
  </a>
</li>
<li className="cart-nav-item">
  <a href="#" onClick={() => setCurrentPage('cart')}>
    <span className="cart-icon">🛒</span>
    Cart
    <span className="cart-count">{cart.length}</span>
  </a>
</li>
                <li><a href='/about'>About Us</a></li>
                <li>
  <a
    href="/marketplace"
    onClick={(e) => {
      e.preventDefault()
      setCurrentPage('marketplace')
    }}
  >
    Marketplace
  </a>
</li>
                <li><a href='/login'>Login</a></li>
                <li><a href='/signup'>Sign Up</a></li>
                <li><a href='/farming-resources'>Farming Resources</a></li>
                <li>
  <a
    href="#dashboard"
    onClick={(e) => {
      e.preventDefault()
      setCurrentPage('dashboard')
    }}
  >
    Farmer Dashboard
  </a>
</li>
            </ul>
        </nav>
    )
}

export default Navbar

