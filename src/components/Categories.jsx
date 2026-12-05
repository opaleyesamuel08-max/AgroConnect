import { Link } from 'react-router'

const categories = [
  ['Vegetables', 'Tomatoes, peppers and greens', 'tomatoes'],
  ['Grains', 'Rice, maize and beans', 'grains'],
  ['Fruits', 'Seasonal fruit and plantains', 'plantain'],
  ['Livestock', 'Browse livestock listings', 'livestock']
]

export default function Categories() {
  return (
    <section className="release-shell home-section">
      <div className="release-section-heading"><h2>Shop by category</h2><Link to="/marketplace">Browse all produce →</Link></div>
      <div className="release-category-grid">
        {categories.map(([name, description, image]) => (
          <Link className="release-category" to={`/marketplace?category=${encodeURIComponent(name)}`} key={name}>
            <img src={`/market/${image}.jpg`} alt="" loading="lazy" width="358" height="358" />
            <div><h3>{name}</h3><p>{description}</p></div>
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
