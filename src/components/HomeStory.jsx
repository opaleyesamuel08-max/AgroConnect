import { Link } from 'react-router'
import farmerDestination from './farmerDestination.js'

const benefits = [
  ['Explore Nigerian produce', 'Find vegetables, grains, fruit and more in one catalogue.'],
  ['See what’s in stock', 'Check prices and availability before building your basket.'],
  ['Get to know the seller', 'See who listed each product and read browser-local reviews.']
]

const profiles = [
  ['Aisha Bello', 'Maize grower', 'farmer-aisha'],
  ['Musa Farms', 'Pepper grower', 'farmer-musa'],
  ['Grace Farms', 'Vegetable grower', 'farmer-grace']
]

export function HomeBenefits() {
  return (
    <section className="release-shell benefit-grid" aria-label="Marketplace benefits">
      {benefits.map(([title, description]) => (
        <div key={title}><div><h2>{title}</h2><p>{description}</p></div></div>
      ))}
    </section>
  )
}

export default function HomeStory({ user }) {
  return (
    <>
      <section className="release-shell home-section">
        <div className="release-section-heading">
          <div><h2>Meet the farmers</h2><p>Demonstration profiles with generated portraits.</p></div>
        </div>
        <div className="farmer-profile-grid">
          {profiles.map(([name, crop, image]) => (
            <article key={name} className="farmer-profile">
              <img src={`/market/${image}.jpg`} alt="" loading="lazy" width="358" height="358" />
              <div><h3>{name}</h3><p>{crop}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="release-shell home-section">
        <div className="release-section-heading"><h2>How AgroConnect works</h2></div>
        <ol className="journey-grid">
          <li><h3>Browse the market</h3><p>Explore categories and compare prices and available quantities.</p></li>
          <li><h3>Build your basket</h3><p>Save favourites or add produce to your cart and sign in to check out.</p></li>
          <li><h3>Follow your demo order</h3><p>Find your order reference and simulated delivery updates in My Orders.</p></li>
        </ol>
      </section>
      <section className="release-shell home-section">
        <div className="home-callout">
          <div><h2>Take a look around the market.</h2><p>Browse the harvest or try listing your first demo product.</p></div>
          <div className="release-actions">
            <Link className="release-button release-button-gold" to="/marketplace">Shop the Marketplace</Link>
            <Link className="release-button release-button-outline" to={farmerDestination(user)}>Become a Farmer</Link>
          </div>
        </div>
      </section>
    </>
  )
}
