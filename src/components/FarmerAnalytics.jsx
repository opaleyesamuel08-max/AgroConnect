import { formatNaira } from '../data/productPresentation.js'

function FarmerAnalytics({ orders = [] }) {

  const activeOrders = orders.filter(
    (order) => order.status !== 'Cancelled (Demo)'
  )

  const totalRevenue = activeOrders.reduce(
    (total, order) => total + order.total,
    0
  )

  const totalUnits = activeOrders.reduce(
    (total, order) =>
      total + order.items.reduce(
        (sum, product) => sum + product.quantity,
        0
      ),
    0
  )

  const deliveredOrders = orders.filter(
    (order) => order.status === 'Delivered (Demo)'
  ).length

  const productSales = {}

  activeOrders.forEach((order) => {
    order.items.forEach((product) => {

      if (!productSales[product.id]) {
        productSales[product.id] = {
          name: product.name,
          quantity: 0
        }
      }

      productSales[product.id].quantity +=
        product.quantity

    })
  })

  const bestSellers = Object.values(productSales)
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 5)

  const highestQuantity =
    bestSellers[0]?.quantity || 1

  return (
    <section id="farmer-sales" className="farmer-analytics">

      <div className="analytics-heading">

        <span>BUSINESS PERFORMANCE</span>

        <h2>Sales Overview</h2>

        <p>
          Monitor marketplace orders and business
          performance.
        </p>

      </div>

      <div className="analytics-stats">

        <div className="analytics-stat">
          <span>🛒</span>
          <p>Total Orders</p>
          <h2>{orders.length}</h2>
        </div>

        <div className="analytics-stat">
          <span>💰</span>
          <p>Demo Order Value</p>
          <h2>{formatNaira(totalRevenue)}</h2>
        </div>

        <div className="analytics-stat">
          <span>📦</span>
          <p>Units Ordered</p>
          <h2>{totalUnits}</h2>
        </div>

        <div className="analytics-stat">
          <span>🚚</span>
          <p>Delivered Orders</p>
          <h2>{deliveredOrders}</h2>
        </div>

      </div>

      <div className="analytics-panel">

        <h2>Best-Selling Products</h2>

        {bestSellers.length === 0 ? (

          <div className="analytics-empty">
            <span>📊</span>
            <h3>No sales data yet</h3>

            <p>
              Sales statistics will appear when
              demo orders are placed.
            </p>
          </div>

        ) : (

          <div className="sales-chart">

            {bestSellers.map((product, index) => (

              <div
                className="sales-chart-item"
                key={index}
              >

                <div className="sales-chart-label">
                  <strong>{product.name}</strong>

                  <span>
                    {product.quantity} units
                  </span>
                </div>

                <div className="sales-chart-track">

                  <div
                    className="sales-chart-bar"
                    style={{
                      width: `${
                        product.quantity /
                        highestQuantity * 100
                      }%`
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      <p className="analytics-demo-note">
        Statistics are based on demo orders
        saved in this browser.
      </p>

    </section>
  )
}

export default FarmerAnalytics
