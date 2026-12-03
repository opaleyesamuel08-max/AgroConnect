
import { useNavigate } from 'react-router'

function Hero() {

  const navigate = useNavigate()

  return (
    <section className="hero">
      <div className="hero-content">

        <h1>
          Fresh From Farms, Straight To You.
        </h1>

        <p>
          Discover fresh produce, connect with
          farmers, and support local agriculture.
        </p>

        <button
          onClick={() => navigate('/marketplace')}
        >
          Explore Marketplace
        </button>

      </div>
    </section>
  )
}

export default Hero
