import { productPhoto, formatNaira } from '../data/productPresentation.js'

import { useState } from 'react'
import { Link } from 'react-router'
import './ProductExtras.css'
import { useNotification } from './notificationContext.js'

function ProductExtras({ product, products, user }) {
  const notify = useNotification()

  const storageKey = `agroconnect-reviews-${product.id}`

  const [reviews, setReviews] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(storageKey) || '[]'
      )

      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  })

  const existingReview = reviews.find(
    (review) => review.userId === user?.id
  )

  const [rating, setRating] = useState(
    existingReview?.rating || 5
  )

  const [comment, setComment] = useState(
    existingReview?.comment || ''
  )

  const [message, setMessage] = useState('')

  const averageRating = reviews.length > 0
    ? reviews.reduce(
        (total, review) => total + review.rating,
        0
      ) / reviews.length
    : 0

  const otherProducts = products.filter(
    (item) => item.id !== product.id
  )

  const relatedProducts = [
    ...otherProducts.filter(
      (item) => item.category === product.category
    ),
    ...otherProducts.filter(
      (item) => item.category !== product.category
    )
  ].slice(0, 3)

  function renderStars(value) {
    const rounded = Math.round(value)

    return '★'.repeat(rounded) +
      '☆'.repeat(5 - rounded)
  }

  function submitReview(e) {

    e.preventDefault()

    if (!user) {
      setMessage('Please sign in to leave a review.')
      return
    }

    if (!comment.trim()) {
      setMessage('Please write a review.')
      return
    }

    const newReview = {
      id: existingReview?.id || crypto.randomUUID(),
      userId: user.id,
      name: user.name,
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString()
    }

    const updatedReviews = [
      newReview,
      ...reviews.filter(
        (review) => review.userId !== user.id
      )
    ]

    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(updatedReviews)
      )

      setReviews(updatedReviews)

      setMessage('')
      notify(
        existingReview
          ? 'Your review has been updated!'
          : 'Thank you for your review!'
      )
    } catch {
      setMessage('Unable to save your review.')
    }
  }

  return (
    <div className="product-extras">

      {/* CUSTOMER REVIEWS */}

      <section className="extras-review-section">

        <h2>Customer Reviews</h2>

        <div className="extras-rating-summary">

          <h2>
            {averageRating.toFixed(1)}
          </h2>

          <div>

            <div
              className="extras-stars"
              aria-label={`${averageRating.toFixed(1)} out of 5 stars`}
            >
              {renderStars(averageRating)}
            </div>

            <p>
              Based on {reviews.length} reviews
            </p>

          </div>

        </div>

        {user ? (

          <form
            className="extras-review-form"
            onSubmit={submitReview}
          >

            <h3>
              {existingReview
                ? 'Edit Your Review'
                : 'Write a Review'}
            </h3>

            <label>Your Rating</label>

            <div className="extras-star-picker">

              {[1, 2, 3, 4, 5].map((star) => (

                <button
                  type="button"
                  key={star}
                  className={
                    star <= rating ? 'selected' : ''
                  }
                  aria-label={`Rate ${star} out of 5`}
                  aria-pressed={rating === star}
                  onClick={() => setRating(star)}
                >
                  {star <= rating ? '★' : '☆'}
                </button>

              ))}

              <span>{rating}/5</span>

            </div>

            <label htmlFor="review-comment">
              Your Experience
            </label>

            <textarea
              id="review-comment"
              rows="4"
              maxLength={500}
              value={comment}
              placeholder="Share your experience with this product..."
              onChange={(e) =>
                setComment(e.target.value)
              }
              required
            />

            <small>
              {comment.length}/500 characters
            </small>

            <button
              type="submit"
              className="extras-submit-review"
            >
              {existingReview
                ? 'Update Review'
                : 'Submit Review'}
            </button>

            {message && (
              <p role="status">{message}</p>
            )}

          </form>

        ) : (

          <div className="extras-login-note">

            <p>Sign in to leave a product review.</p>

            <Link to="/login" className="primary-link">
              Login
            </Link>

          </div>

        )}

        <div className="extras-review-list">

          {reviews.length === 0 && (
            <p>
              No reviews yet. Be the first to review
              this product.
            </p>
          )}

          {reviews.map((review) => (

            <article
              className="extras-review-card"
              key={review.id}
            >

              <div className="extras-review-author">

                <span className="extras-review-avatar">
                  👤
                </span>

                <div>
                  <h4>{review.name}</h4>

                  <small>
                    {new Date(
                      review.createdAt
                    ).toLocaleDateString('en-NG')}
                  </small>
                </div>

              </div>

              <div
                className="extras-stars"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {renderStars(review.rating)}
              </div>

              <p>{review.comment}</p>

            </article>

          ))}

        </div>

        <small className="extras-demo-note">
          Demo reviews are stored in this browser.
        </small>

      </section>

      {/* RELATED PRODUCTS */}

      {relatedProducts.length > 0 && (

        <section className="extras-related-section">

          <h2>You May Also Like</h2>

          <p>
            Discover more fresh produce from our marketplace.
          </p>

          <div className="extras-related-grid">

            {relatedProducts.map((item) => (

              <article
                className="extras-related-card"
                key={item.id}
              >

                <Link to={`/product/${item.id}`}>

                  <img
                    src={productPhoto(item)}
                    alt={item.name}
                    loading="lazy"
                  />

                </Link>

                <div className="extras-related-info">

                  <small>{item.category}</small>

                  <h3>{item.name}</h3>

                  <strong>
                    {formatNaira(item.price)}
                  </strong>

                  <Link
                    className="extras-view-product"
                    to={`/product/${item.id}`}
                  >
                    View Product
                  </Link>

                </div>

              </article>

            ))}

          </div>

        </section>

      )}

    </div>
  )
}

export default ProductExtras
