import { productPhoto, formatNaira } from '../data/productPresentation.js'

import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import OrderTracking from './OrderTracking.jsx'

function Orders({ orders }) {
  const location = useLocation()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const statuses = [...new Set(orders.map((order) => order.status))]
  const matching = orders.filter((order) =>
    (!status || order.status === status) &&
    order.reference.toLowerCase().includes(query.trim().toLowerCase())
  )

  const placedOrder = orders.find(
    (order) =>
      order.id === location.state?.placedOrderId
  )

  return (
    <section className="orders-page">

      {placedOrder && (

        <div className="order-confirmation">

          <span className="order-confirmation-icon">
            ✓
          </span>

          <h2>Order Placed Successfully!</h2>

          <p>Thank you for shopping with AgroConnect.</p>

          <strong>
            Order Reference: {placedOrder.reference}
          </strong>

          <small>
            This is a demo order. No payment was made.
          </small>

        </div>

      )}

      <div className="orders-heading">

        <div>
          <h1>My Orders</h1>
          <p>View your previous purchases.</p>
        </div>

        <Link
          className="primary-link"
          to="/marketplace"
        >
          Continue Shopping
        </Link>

      </div>

      {orders.length > 0 && (
        <div className="marketplace-controls">
          <input type="search" aria-label="Search by order reference" placeholder="Search by order reference" value={query} onChange={(event) => setQuery(event.target.value)} />
          <select aria-label="Filter orders by status" value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="">All Statuses</option>
            {statuses.map((option) => <option key={option}>{option}</option>)}
          </select>
        </div>
      )}

      {orders.length === 0 ? (

        <div className="empty-orders">

          <span>📦</span>

          <h2>No orders yet</h2>

          <p>
            Your completed orders will appear here.
          </p>

          <Link
            className="primary-link"
            to="/marketplace"
          >
            Start Shopping
          </Link>

        </div>

      ) : matching.length === 0 ? (
        <p role="status">No orders match your search and status.</p>
      ) : (

        <div className="orders-list">

          {matching.map((order) => (

            <article
              className="order-card"
              key={order.id}
            >

              <div className="order-card-header">

                <div>
                  <h3>{order.reference}</h3>

                  <p>
                    {new Date(
                      order.createdAt
                    ).toLocaleDateString('en-NG')}
                  </p>
                </div>

                <span className="order-status">
                  {order.status}
                </span>

              </div>

              <OrderTracking status={order.status} />

              <div className="order-products">

                {order.items.map((product, index) => (

                  <div
                    className="order-product"
                    key={`${product.id}-${index}`}
                  >

                    <img
                      src={productPhoto(product)}
                      alt={product.name} loading="lazy"
                    />

                    <div>
                      <h4>{product.name}</h4>

                      <p>
                        Quantity: {product.quantity}
                      </p>
                    </div>

                    <strong>
                      {formatNaira(product.price * product.quantity)}
                    </strong>

                  </div>

                ))}

              </div>

              <div className="order-card-footer">

                <div>
                  <small>Delivery Location</small>
                  <p>{order.city}, {order.state}</p>
                </div>

                <div>
                  <small>Order Total</small>
                  <h3>
                    {formatNaira(order.total)}
                  </h3>
                </div>

              </div>

            </article>

          ))}

        </div>

      )}

    </section>
  )
}

export default Orders
