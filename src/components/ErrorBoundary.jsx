import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children

    return (
      <main className="content-page release-error">
        <h1>Something went wrong</h1>
        <p>Reload the page to try again, or return to the homepage.</p>
        <div className="account-quick-actions">
          <button type="button" onClick={() => window.location.reload()}>Reload Page</button>
          <a className="primary-link" href="/">Return Home</a>
        </div>
      </main>
    )
  }
}
