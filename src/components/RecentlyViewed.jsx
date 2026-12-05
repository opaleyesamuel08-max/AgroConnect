import { productPhoto } from '../data/productPresentation.js'
import { Link } from 'react-router'

export default function RecentlyViewed({ products, clearHistory }) {
  return (
    <section className="customer-section">
      <h2>Recently Viewed</h2>
      {products.length === 0 ? (
        <p>Products you open will appear here. <Link to="/marketplace">Browse the marketplace</Link>.</p>
      ) : (
        <>
          <button type="button" onClick={clearHistory}>Clear History</button>
          <ul className="customer-grid recent-products">
            {products.map((product) => (
              <li key={product.id}>
                <Link to={`/product/${product.id}`}>
                  <img src={productPhoto(product)} alt="" loading="lazy" />
                  {product.name}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
