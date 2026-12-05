import { Link } from 'react-router'

export default function Brand({ onClick }) {
  return (
    <Link to="/" className="brand" onClick={onClick}>
      <img src="/agroconnect-mark.svg" alt="" width="44" height="44" />
      <span>Agro<span>Connect</span></span>
    </Link>
  )
}
