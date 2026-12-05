import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { articles } from '../data/articles.js'

const titles = {
  '/marketplace': 'Marketplace', '/wishlist': 'Wishlist', '/cart': 'Cart',
  '/checkout': 'Checkout', '/orders': 'My Orders', '/account': 'My Account',
  '/dashboard': 'Farmer Dashboard', '/login': 'Log In', '/signup': 'Sign Up',
  '/about': 'About Us', '/farming-resources': 'Farming Resources',
  '/faq': 'Frequently Asked Questions', '/contact': 'Contact Us'
}

export default function PageTitle({ products }) {
  const { pathname, hash } = useLocation()
  const [, section, id] = pathname.split('/')
  let title = titles[pathname] ?? 'Page Not Found'
  if (pathname === '/') title = 'Fresh from Nigerian Farmers'
  if (section === 'product' && id) title = products.find((product) => String(product.id) === id)?.name ?? 'Product Not Found'
  if (section === 'farming-resources' && id) title = articles.find((article) => article.slug === id)?.title ?? 'Article Not Found'

  useEffect(() => {
    document.title = `${title} | AgroConnect`
  }, [title])

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
