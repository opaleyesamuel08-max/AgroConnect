import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'

const questions = [
  ['How do I create an account?', 'Choose Sign Up and enter a demo name and email. Your account is saved in this browser and sign-in uses the registered email.'],
  ['How do I find and buy produce?', 'Open Marketplace and search by product or seller. Use category and price controls to narrow the list, then open a product to choose a quantity.'],
  ['What is the difference between the cart and wishlist?', 'The cart holds products and quantities for checkout. Use the heart button to save a product for later in your wishlist.'],
  ['How do I place an order?', 'Add products to your cart, sign in and fill in fictional delivery details at checkout. A successful demo order receives a reference.'],
  ['How does delivery tracking work?', 'Open My Orders to see the simulated delivery stages. Farmers can advance those stages from Order Management.'],
  ['Can I cancel an order?', 'In the demo, a farmer can cancel a confirmed or processing order from the dashboard. The customer can see the updated status in My Orders.'],
  ['How do I register as a farmer?', 'Choose Farmer when creating a demo account. Sign in to access the Farmer Dashboard. This browser holds one demo account, so use a separate browser profile to try a second role while keeping the current account.'],
  ['How do farmers manage products?', 'Use the Farmer Dashboard to add a listing, edit details or delete a listing. Previously placed orders retain their item details.'],
  ['How do I update inventory?', 'Open Stock Management in the Farmer Dashboard, enter the available quantity for a product and choose Update Stock.'],
  ['How do I leave a review?', 'Sign in, open the product page, choose a star rating and write a comment. Revisiting the product lets you edit your review.'],
  ['Do demo payments charge me?', 'No. Checkout simulates an order without taking payment or requesting payment card details.'],
  ['Where is my data stored?', 'The demo stores account, marketplace activity and orders in this browser using LocalStorage. Data does not sync across devices or browser profiles.']
]

export function FAQ() {
  const [search, setSearch] = useState('')
  const { hash } = useLocation()

  useEffect(() => {
    if (hash !== '#farmer-registration') return
    const answer = document.getElementById('farmer-registration')
    if (!answer) return
    answer.open = true
    answer.querySelector('summary')?.focus()
  }, [hash])
  const matches = questions.filter((entry) => entry.join(' ').toLowerCase().includes(search.trim().toLowerCase()))

  return (
    <main className="content-page customer-page">
      <h1>Frequently Asked Questions</h1>
      <div className="marketplace-controls">
        <input type="search" aria-label="Search frequently asked questions" placeholder="Search questions" value={search} onChange={(event) => setSearch(event.target.value)} />
      </div>
      {matches.map(([question, answer]) => (
        <details key={question} className="faq-item" id={question === 'How do I register as a farmer?' ? 'farmer-registration' : undefined}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
      {matches.length === 0 && <p role="status">No matching questions. Try a shorter search.</p>}
      <p className="customer-section"><Link to="/contact">Try the Contact Us form</Link></p>
    </main>
  )
}

export function Contact() {
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (['name', 'email', 'subject', 'message'].some((field) => !data.get(field).trim())) {
      setError('Complete all fields before submitting.')
      setSubmitted(false)
      return
    }
    event.currentTarget.reset()
    setError('')
    setSubmitted(true)
  }

  return (
    <main className="content-page customer-page">
      <h1>Contact Us</h1>
      <p>This form is a frontend demonstration. It does not send email or save messages.</p>
      <form className="customer-form customer-section" onSubmit={submit} onChange={() => { setSubmitted(false); setError('') }}>
        <label>Full name<input required maxLength={80} name="name" autoComplete="name" /></label>
        <label>Email address<input required maxLength={254} name="email" type="email" autoComplete="email" /></label>
        <label>Subject<input required maxLength={120} name="subject" /></label>
        <label>Message<textarea required maxLength={1000} name="message" rows={6} aria-describedby="contact-limit" /></label>
        <small id="contact-limit">Up to 1,000 characters.</small>
        {error && <p role="alert">{error}</p>}
        <button type="submit">Submit Demo Message</button>
        <div role="status">{submitted && 'Demo message submitted. No email was sent.'}</div>
      </form>
    </main>
  )
}

export function About() {
  return (
    <main className="content-page customer-page">
      <h1>About AgroConnect</h1>
      <p>AgroConnect is a demonstration marketplace for discovering agricultural produce and exploring how farmers and customers could trade online in Nigeria.</p>
      <section className="customer-section">
        <h2>Why AgroConnect Exists</h2>
        <p>Some small-scale farmers face limited access to buyers, uneven transport and storage options, and losses between harvest and sale. Customers may have difficulty finding out what is available, how it is priced and who is selling it.</p>
        <p>Read more about these challenges from the <a href="https://www.fao.org/nigeria/fao-in-nigeria/nigeria-at-a-glance">Food and Agriculture Organization</a>.</p>
      </section>
      <section className="customer-section">
        <h2>Mission and Vision</h2>
        <p>Our mission is to make produce easier to list, discover and compare. Our vision is a more accessible agricultural marketplace where small producers can reach buyers and customers can make informed choices about what they buy.</p>
      </section>
      <section className="customer-section">
        <h2>For Farmers and Customers</h2>
        <p>Farmers can create listings, set prices, manage stock and follow demo orders in the dashboard. Customers can browse by category, see seller names and available stock, save products, and leave reviews after signing in.</p>
      </section>
      <section className="customer-section">
        <h2>How the Demo Works</h2>
        <p>Try a customer account to browse and place an order with fictional details, or a farmer account to manage listings and update simulated delivery stages. Accounts and activity are stored in your browser. Checkout does not take payments or arrange deliveries.</p>
        <div className="account-quick-actions">
          <Link className="primary-link" to="/marketplace">Explore Marketplace</Link>
          <Link to="/farming-resources">Farming Resources</Link>
          <Link to="/faq">FAQ</Link>
        </div>
      </section>
    </main>
  )
}
