
const trackingStages = [
  {
    status: 'Confirmed',
    icon: '📋',
    description: 'Your order has been received.'
  },
  {
    status: 'Processing',
    icon: '📦',
    description: 'Your farmer is preparing your order.'
  },
  {
    status: 'Shipped',
    icon: '🚚',
    description: 'Your order is on its way.'
  },
  {
    status: 'Delivered',
    icon: '✅',
    description: 'Your order has been delivered.'
  }
]

function OrderTracking({ status = '' }) {

  const currentStatus = status.replace(' (Demo)', '')

  const currentStage = trackingStages.findIndex(
    (stage) => stage.status === currentStatus
  )

  if (currentStatus === 'Cancelled') {
    return (
      <div className="tracking-cancelled">

        <span>❌</span>

        <div>
          <h3>Order Cancelled</h3>

          <p>
            This order is no longer being processed.
          </p>
        </div>

      </div>
    )
  }

  if (currentStage === -1) {
    return (
      <p className="tracking-demo-note">
        Tracking information is currently unavailable.
      </p>
    )
  }

  const progress =
    (currentStage / (trackingStages.length - 1)) * 100

  return (
    <div className="order-tracking">

      <div className="tracking-heading">

        <h3>Track Your Order</h3>

        <span className="tracking-current-status">
          {currentStatus}
        </span>

      </div>

      <div
        className="tracking-progress"
        role="progressbar"
        aria-label="Order delivery progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >

        <div
          className="tracking-progress-fill"
          style={{ width: `${progress}%` }}
        />

      </div>

      <div className="tracking-stages">

        {trackingStages.map((stage, index) => {

          const completed = index < currentStage
          const current = index === currentStage

          return (
            <div
              key={stage.status}
              className={`tracking-stage ${
                completed ? 'completed' : ''
              } ${current ? 'current' : ''}`}
              aria-current={current ? 'step' : undefined}
            >

              <div className="tracking-stage-icon">

                {completed ? '✓' : stage.icon}

              </div>

              <div className="tracking-stage-info">

                <h4>{stage.status}</h4>

                <p>{stage.description}</p>

                {current && (
                  <small>Current stage</small>
                )}

              </div>

            </div>
          )
        })}

      </div>

      <p className="tracking-demo-note">
        Simulated delivery tracking.
        No real shipment is taking place.
      </p>

    </div>
  )
}

export default OrderTracking
