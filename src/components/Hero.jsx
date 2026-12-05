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
        <img src="/market/farm-landscape.jpg" srcSet="/market/farm-landscape-small.jpg 768w, /market/farm-landscape.jpg 1672w" sizes="(max-width: 760px) 92vw, 50vw" alt="3D illustration of green crop rows and a red-earth path on a Nigerian farm" width="1672" height="941" fetchPriority="high" />
      </figure>
    </section>
  )
}
