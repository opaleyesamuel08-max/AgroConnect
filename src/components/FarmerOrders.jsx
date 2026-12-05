import { productPhoto, formatNaira } from '../data/productPresentation.js'

import { useState } from 'react'

const statuses = [
  'Confirmed (Demo)',
  'Processing (Demo)',
  'Shipped (Demo)',
  'Delivered (Demo)',
  'Cancelled (Demo)'
]

const nextStatuses = {
  'Confirmed (Demo)': [
    'Processing (Demo)',
    'Cancelled (Demo)'
  ],
  'Processing (Demo)': [
    'Shipped (Demo)',
    'Cancelled (Demo)'
  ],
  'Shipped (Demo)': ['Delivered (Demo)'],
  'Delivered (Demo)': [],
  'Cancelled (Demo)': []
}

function FarmerOrders({ orders = [], updateOrderStatus }) {

  const [statusFilter, setStatusFilter] = useState('all')

  const filteredOrders = orders.filter((order) =>
    statusFilter === 'all' ||
    order.status === statusFilter
  )

  return (
    <section id="farmer-orders" className="farmer-orders">

      <div className="farmer-orders-heading">

        <div>
          <h2>Order Management</h2>
          <p>Manage and monitor customer orders.</p>
        </div>

        <select
          aria-label="Filter orders"
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value)
          }
        >
          <option value="all">All Orders</option>

          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}

        </select>

      </div>

      <p className="farmer-order-count">
        Showing {filteredOrders.length} of {orders.length} orders
      </p>

      {filteredOrders.length === 0 ? (

        <div className="farmer-orders-empty">
          <span>📦</span>
          <h3>No orders found</h3>
          <p>Matching customer orders will appear here.</p>
        </div>

      ) : (

        <div className="farmer-orders-grid">

          {filteredOrders.map((order) => (

            <article
              className="farmer-order-card"
              key={order.id}
            >

              <div className="farmer-order-header">

                <h3>{order.reference}</h3>

                <span className="farmer-order-status">
                  {order.status}
                </span>

              </div>

              <p className="farmer-order-date">
                {new Date(
                  order.createdAt
                ).toLocaleDateString('en-NG')}
              </p>

              <div className="farmer-order-location">

                <small>Delivery Location</small>

                <p>
                  {order.city}, {order.state}
                </p>

              </div>

              <div className="farmer-order-products">

                {order.items.map((product) => (

                  <div
                    className="farmer-order-product"
                    key={product.id}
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

                  </div>

                ))}

              </div>

              <div className="farmer-order-total">

                <span>Order Total</span>

                <strong>
                  {formatNaira(order.total)}
                </strong>

              </div>

              <div className="farmer-order-update">

                <label htmlFor={`status-${order.id}`}>
                  Update Order Status
                </label>

                <select
                  id={`status-${order.id}`}
                  value={order.status}
                  disabled={
                    !nextStatuses[order.status]?.length
                  }
                  onChange={(e) => {

                    const newStatus = e.target.value

                    if (
                      newStatus === 'Cancelled (Demo)' &&
                      !window.confirm(
                        'Are you sure you want to cancel this order?'
                      )
                    ) {
                      return
                    }

                    updateOrderStatus(
                      order.id,
                      newStatus
                    )
                  }}
                >

                  <option value={order.status}>
                    {order.status}
                  </option>

                  {(nextStatuses[order.status] || [])
                    .map((status) => (

                      <option key={status} value={status}>
                        {status}
                      </option>

                    ))}

                </select>

              </div>

            </article>

          ))}

        </div>

      )}

      <p className="analytics-demo-note">
        Order management is for demonstration purposes.
        No real shipments or deliveries occur.
      </p>

    </section>
  )
}

export default FarmerOrders
