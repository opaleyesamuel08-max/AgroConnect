
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

function AccountForm({ mode, account, setAccount }) {

  const navigate = useNavigate()
  const isSignup = mode === 'signup'

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('customer')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const cleanEmail = email.trim().toLowerCase()

    if (isSignup) {

      if (!name.trim()) {
        setError('Please enter your full name.')
        return
      }

      const newAccount = {
        id: crypto.randomUUID(),
        name: name.trim(),
        email: cleanEmail,
        role: role,
        signedIn: true
      }

      setAccount(newAccount)

      navigate(
        role === 'farmer'
          ? '/dashboard'
          : '/account',
        { replace: true }
      )

    } else {

      if (!account || account.email !== cleanEmail) {
        setError(
          'Demo account not found. Please register first.'
        )
        return
      }

      setAccount({
        ...account,
        signedIn: true
      })

      navigate(
        account.role === 'farmer'
          ? '/dashboard'
          : '/account',
        { replace: true }
      )
    }
  }

  return (
    <section className="auth-page">

      <div className="auth-banner">
        <span>AGROCONNECT COMMUNITY</span>

        <h1>
          Growing together.
          From farm to table.
        </h1>

        <p>
          Connecting local farmers with customers
          and creating opportunities for agriculture.
        </p>

        <div className="auth-benefits">
          <p>✓ Discover fresh agricultural produce</p>
          <p>✓ Connect with local farmers</p>
          <p>✓ Manage your farm products</p>
          <p>✓ Support local agriculture</p>
        </div>
      </div>

      <div className="auth-form-container">

        <h2>
          {isSignup
            ? 'Create Your Account'
            : 'Welcome Back'}
        </h2>

        <p className="auth-description">
          {isSignup
            ? 'Join the AgroConnect community today.'
            : 'Sign in to your AgroConnect demo account.'}
        </p>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >

          {isSignup && (
            <div className="form-group">
              <label htmlFor="account-name">
                Full Name
              </label>

              <input
                id="account-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="account-email">
              Email Address
            </label>

            <input
              id="account-email"
              type="email"
              placeholder="demo@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {isSignup && (
            <div className="form-group">
              <label htmlFor="account-role">
                Account Type
              </label>

              <select
                id="account-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="customer">
                  Customer - Buy produce
                </option>

                <option value="farmer">
                  Farmer - Sell produce
                </option>
              </select>
            </div>
          )}

          <button
            className="auth-submit"
            type="submit"
          >
            {isSignup
              ? 'Create Demo Account'
              : 'Sign In'}
          </button>

        </form>

        <p className="auth-switch">
          {isSignup
            ? 'Already have an account? '
            : "Don't have an account? "}

          <Link to={isSignup ? '/login' : '/signup'}>
            {isSignup ? 'Login' : 'Sign Up'}
          </Link>
        </p>

        <p className="auth-demo-note">
          This is a frontend demonstration.
          Use fictional details, not sensitive information.
          No password or real authentication is required.
          Creating a new demo account replaces the previous
          account saved in this browser.
        </p>

      </div>
    </section>
  )
}

export default AccountForm
