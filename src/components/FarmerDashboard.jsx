import { productPhoto, formatNaira } from '../data/productPresentation.js'

import { useState } from 'react'
import { useNotification } from './notificationContext.js'
import FarmerAnalytics from './FarmerAnalytics.jsx'
import FarmerOrders from './FarmerOrders.jsx'

const emptyForm = {
  name: '',
  category: 'Vegetables',
  price: '',
  seller: '',
  description: '',
  image: ''
}

function FarmerDashboard({ products, setProducts, orders, updateOrderStatus }) {
  const [formData, setFormData] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const notify = useNotification()

  function handleChange(e) {
    const { name, value } = e.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()

    const productData = {
      ...formData,
      price: Number(formData.price)
    }

    if (editingId !== null) {
      setProducts((previousProducts) =>
        previousProducts.map((product) =>
          product.id === editingId
            ? { ...product, ...productData }
            : product
        )
      )

      notify('Product updated successfully.')
    } else {
      const newProduct = {
        ...productData,
        id: crypto.randomUUID()
      }

      setProducts((previousProducts) => [
        ...previousProducts,
        newProduct
      ])

      notify('Product added successfully.')
    }

    setFormData(emptyForm)
    setEditingId(null)
    setShowForm(false)
  }

  function editProduct(product) {
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      seller: product.seller,
      description: product.description,
      image: product.image
    })

    setEditingId(product.id)
    setShowForm(true)
  }

  function deleteProduct(productId) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this product?'
    )

    if (!confirmed) return

    setProducts((previousProducts) =>
      previousProducts.filter(
        (product) => product.id !== productId
      )
    )

    notify('Product deleted successfully.')
  }

  function openAddForm() {
    setFormData(emptyForm)
    setEditingId(null)
    setShowForm(true)
  }

  function cancelForm() {
    setShowForm(false)
    setEditingId(null)
    setFormData(emptyForm)
  }

  const totalCategories = new Set(
    products.map((product) => product.category)
  ).size

  const catalogueValue = products.reduce(
    (total, product) => total + product.price,
    0
  )

  return (
    <section className="farmer-dashboard">
      <div className="dashboard-heading">
        <div>
          <span className="dashboard-label">
            FARMER PORTAL
          </span>

          <h1>Farmer Dashboard</h1>

          <p>
            Manage your demo listings, orders and stock.
          </p>
        </div>

        <button
          className="add-product-button"
          onClick={openAddForm}
        >
          + Add New Product
        </button>
      </div>

      <nav className="dashboard-links" aria-label="Farmer tools">
        <a href="#farmer-inventory">Stock management</a>
        <a href="#farmer-sales">Sales overview</a>
        <a href="#farmer-orders">Order management</a>
      </nav>

      <div className="dashboard-stats">
        <div className="stat-card">
          <span className="stat-icon">📦</span>
          <p>Total Products</p>
          <h2>{products.length}</h2>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🌾</span>
          <p>Product Categories</p>
          <h2>{totalCategories}</h2>
        </div>

        <div className="stat-card">
          <span className="stat-icon">💰</span>
          <p>Catalogue Value</p>
          <h2>{formatNaira(catalogueValue)}</h2>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🛒</span>
          <p>Total Orders</p>
          <h2>{orders.length}</h2>
          <small>Demo statistic</small>
        </div>
      </div>


      {showForm && (
        <div className="product-form-container">
          <h2>
            {editingId !== null
              ? 'Edit Product'
              : 'Add New Product'}
          </h2>

          <form
            className="product-form"
            onSubmit={handleSubmit}
          >
            <div className="form-group">
              <label>Product Name</label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Fresh Pineapple"
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Vegetables">
                  Vegetables
                </option>

                <option value="Grains">Grains</option>
                <option value="Fruits">Fruits</option>
                <option value="Livestock">
                  Livestock
                </option>
              </select>
            </div>

            <div className="form-group">
              <label>Price (₦)</label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="1"
                placeholder="2500"
                required
              />
            </div>

            <div className="form-group">
              <label>Farmer or Seller Name</label>

              <input
                type="text"
                name="seller"
                value={formData.seller}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Image URL</label>

              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://..."
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Product Description</label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                required
              />
            </div>

            <div className="form-actions full-width">
              <button
                type="button"
                className="cancel-button"
                onClick={cancelForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="save-product-button"
              >
                {editingId !== null
                  ? 'Save Changes'
                  : 'Publish Product'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="inventory-container">
        <div className="inventory-heading">
          <div>
            <h2>Product Inventory</h2>
            <p>Manage your marketplace listings.</p>
          </div>

          <span>{products.length} products</span>
        </div>

        <div className="inventory-table-wrapper" tabIndex={0} role="region" aria-label="Product inventory table">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Seller</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="inventory-product">
                      <img
                        src={productPhoto(product)}
                        alt={product.name} loading="lazy"
                      />

                      <strong>{product.name}</strong>
                    </div>
                  </td>

                  <td>
                    <span className="inventory-category">
                      {product.category}
                    </span>
                  </td>

                  <td>{product.seller}</td>

                  <td>
                    {formatNaira(product.price)}
                  </td>

                  <td>
                    <div className="inventory-actions">
                      <button
                        className="edit-product-button"
                        onClick={() => editProduct(product)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-product-button"
                        onClick={() => deleteProduct(product.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {products.length === 0 && (
                <tr>
                  <td colSpan="5">
                    No products available. Add your first product.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <FarmerAnalytics orders={orders} />

      <FarmerOrders
  orders={orders}
  updateOrderStatus={updateOrderStatus}
/>
    </section>
  )
}

export default FarmerDashboard
