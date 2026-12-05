import { Link } from 'react-router'

import farmerDestination from './farmerDestination.js'

export default function Hero({ user }) {
  return (
    <section className="release-hero release-shell">
      <div className="release-hero-copy">
        <p className="release-eyebrow">Nigeria’s demo farm marketplace</p>
        <h1>Fresh from<br />Nigerian Farmers.</h1>
        <p>Discover produce grown across Nigeria, browse by crop, and see how buying directly from local farmers could work.</p>
        <div className="release-actions">
          <Link className="release-button" to="/marketplace">Explore Marketplace <span aria-hidden="true">↗</span></Link>
          <Link className="release-button release-button-outline" to={farmerDestination(user)}>Become a Farmer</Link>
        </div>
      </div>
      <figure className="release-hero-picture">
        <img src="/market/market-hero.jpg" srcSet="/market/market-hero-small.jpg 720w, /market/market-hero.jpg 1440w" sizes="(max-width: 760px) 92vw, 50vw" alt="Illustration of a Nigerian produce seller and shopper beside crates of tomatoes" width="1440" height="960" fetchPriority="high" />
      </figure>
    </section>
  )
}
