import { Link } from 'react-router'

const categories = [
  ['Grains', 'Rice, maize, beans and more.'],
  ['Vegetables', 'Fresh vegetables from local farms.'],
  ['Fruits', 'Seasonal fruits from trusted farmers.'],
  ['Livestock', 'Healthy and well-cared-for animals.']
]

export default function Categories() {
  return (
    <section className="categories">
      <h2>Explore Our Categories</h2>
      <p className="category-description">Find fresh produce from local farmers.</p>
      <div className="category-list">
        {categories.map(([name, description]) => (
          <Link className="category-card category-link" to={`/marketplace?category=${encodeURIComponent(name)}`} key={name}>
            <h3>{name}</h3>
            <p>{description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
