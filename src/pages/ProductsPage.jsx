import { useState } from "react"
import { Link } from "react-router-dom"
import SearchBar from "../components/SearchBar"
import ProductCard from "../components/ProductCard"

function ProductsPage({ products, loading, error, onDelete }) {
  const [searchQuery, setSearchQuery] = useState("")

  const filtered = products.filter((p) => {
    const q = searchQuery.toLowerCase()
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.author && p.author.toLowerCase().includes(q))
    )
  })

  if (loading) return <p className="loading">Loading products...</p>
  if (error)   return <p className="error">Error: {error}</p>

  return (
    <div>
      <div className="page-header">
        <h1>All Products</h1>
        <Link to="/add">
          <button className="btn btn-primary">+ Add Product</button>
        </Link>
      </div>

      <SearchBar query={searchQuery} onChange={setSearchQuery} />

      {filtered.length === 0 ? (
        <p className="no-results">No products match your search.</p>
      ) : (
        <div className="products-grid">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductsPage