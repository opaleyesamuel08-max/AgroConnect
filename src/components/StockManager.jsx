import { productPhoto } from '../data/productPresentation.js'

function StockManager({
  products,
  getStock,
  updateStock
}) {

  const lowStock = products.filter(
    (product) =>
      getStock(product.id) > 0 &&
      getStock(product.id) <= 5
  ).length

  const outOfStock = products.filter(
    (product) => getStock(product.id) === 0
  ).length

  return (
    <section id="farmer-inventory" className="stock-manager">

      <div className="stock-heading">
        <h2>Stock Management</h2>

        <p>
          Monitor and update available product quantities.
        </p>
      </div>

      <div className="stock-summary">

        <div>
          <p>Total Products</p>
          <h2>{products.length}</h2>
        </div>

        <div>
          <p>Low Stock</p>
          <h2>{lowStock}</h2>
        </div>

        <div>
          <p>Out of Stock</p>
          <h2>{outOfStock}</h2>
        </div>

      </div>

      <div className="stock-grid">

        {products.map((product) => {

          const stock = getStock(product.id)

          return (
            <article
              className="stock-card"
              key={product.id}
            >

              <div className="stock-product">

                <img
                  src={productPhoto(product)}
                  alt={product.name} loading="lazy"
                />

                <div>
                  <h3>{product.name}</h3>

                  <p>{stock} units available</p>

                  <span
                    className={`stock-label ${
                      stock === 0
                        ? 'out'
                        : stock <= 5
                          ? 'low'
                          : ''
                    }`}
                  >
                    {stock === 0
                      ? 'Out of Stock'
                      : stock <= 5
                        ? 'Low Stock'
                        : 'In Stock'}
                  </span>
                </div>

              </div>

              <form
                className="stock-form"
                key={`${product.id}-${stock}`}
                onSubmit={(e) => {

                  e.preventDefault()

                  const data = new FormData(
                    e.currentTarget
                  )

                  updateStock(
                    product.id,
                    Number(data.get('quantity'))
                  )
                }}
              >

                <input
                  type="number"
                  name="quantity"
                  min="0"
                  step="1"
                  max="1000000"
                  defaultValue={stock}
                  aria-label={`Stock for ${product.name}`}
                  required
                />

                <button type="submit">
                  Update Stock
                </button>

              </form>

            </article>
          )
        })}

      </div>

      {products.length === 0 && (
        <p>Add products to manage inventory.</p>
      )}

    </section>
  )
}

export default StockManager
