import { useState } from "react"
import { useNavigate } from "react-router-dom"

function AddProductPage({ onAdd }) {
  const navigate = useNavigate()
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    category: "Fiction",
    author: "",
    description: "",
    price: "",
    stock: "",
  })

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!formData.name || !formData.price || !formData.stock) {
      alert("Please fill in name, price, and stock")
      return
    }
    onAdd({
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      author: formData.author || null,
    })
    setSuccess(true)
    setFormData({ name: "", category: "Fiction", author: "", description: "", price: "", stock: "" })
    setTimeout(() => navigate("/products"), 1500)
  }

  return (
    <div className="form-container">
      <h1>Add New Product</h1>
      {success && <p className="success-banner"> Product added! Redirecting...</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Product Name *</label>
          <input name="name" value={formData.name} onChange={handleChange} placeholder="e.g. The Alchemist" />
        </div>

        <div className="form-group">
          <label>Category *</label>
          <select name="category" value={formData.category} onChange={handleChange}>
            <option>Fiction</option>
            <option>Non-Fiction</option>
            <option>Stationery</option>
            <option>Children</option>
            <option>Academic</option>
          </select>
        </div>

        <div className="form-group">
          <label>Author (leave blank for stationery)</label>
          <input name="author" value={formData.author} onChange={handleChange} placeholder="e.g. Paulo Coelho" />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Brief description..." />
        </div>

        <div className="form-group">
          <label>Price ($) *</label>
          <input name="price" type="number" step="0.01" value={formData.price} onChange={handleChange} placeholder="e.g. 12.99" />
        </div>

        <div className="form-group">
          <label>Stock *</label>
          <input name="stock" type="number" value={formData.stock} onChange={handleChange} placeholder="e.g. 25" />
        </div>

        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button type="submit" className="btn btn-primary">Add Product</button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate("/products")}>Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default AddProductPage