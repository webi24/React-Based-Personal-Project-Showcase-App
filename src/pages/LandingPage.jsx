import { Link } from "react-router-dom"
import { useState, useEffect } from "react"

function LandingPage() {
  const [storeInfo, setStoreInfo] = useState(null)

  useEffect(() => {
    fetch("http://localhost:3001/store_info")
      .then((res) => res.json())
      .then((data) => setStoreInfo(data[0]))
      .catch((err) => console.error(err))
  }, [])

  return (
    <div>
      <div className="hero">
        <h1> Page &amp; Pen Admin Portal</h1>
        <p>Manage your books and stationery store from one place</p>
        <Link to="/products">
          <button className="btn btn-primary">View All Products</button>
        </Link>
      </div>

      {storeInfo && (
        <div className="store-info-card">
          <h2>Store Information</h2>
          <p><strong>Name:</strong> {storeInfo.name}</p>
          <p><strong>Description:</strong> {storeInfo.description}</p>
          <p><strong>Phone:</strong> {storeInfo.phone_number}</p>
          <p><strong>Email:</strong> {storeInfo.email}</p>
        </div>
      )}

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <Link to="/products" style={{ textDecoration: "none" }}>
          <div className="store-info-card" style={{ cursor: "pointer", minWidth: "200px" }}>
            <h2> Products</h2>
            <p>Browse and manage your full product catalogue</p>
          </div>
        </Link>
        <Link to="/add" style={{ textDecoration: "none" }}>
          <div className="store-info-card" style={{ cursor: "pointer", minWidth: "200px" }}>
            <h2> Add Product</h2>
            <p>Add a new book or stationery item to the store</p>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default LandingPage