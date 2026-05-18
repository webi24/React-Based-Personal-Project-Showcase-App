import { useParams, useNavigate } from "react-router-dom"
import EditPrice from "../components/EditPrice"
import DeleteButton from "../components/DeleteButton"

function ProductDetail({ products, onUpdate, onDelete }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find((p) => p.id === parseInt(id))

  if (!product) {
    return <p className="loading">Loading product...</p>
  }

  function handleDelete() {
    onDelete(product.id)
    navigate("/products")
  }

  return (
    <div className="detail-container">
      <span className="category">{product.category}</span>
      <h1>{product.name}</h1>

      {product.author && (
        <p className="detail-field">Author: <span>{product.author}</span></p>
      )}
      <p className="detail-field">Description: <span>{product.description}</span></p>
      <p className="detail-field">Stock: <span>{product.stock} units</span></p>

      <EditPrice
        currentPrice={product.price}
        onUpdate={(changes) => onUpdate(product.id, changes)}
      />

      <div className="detail-actions">
        <button className="btn btn-secondary" onClick={() => navigate("/products")}>
          ← Back to Products
        </button>
        <DeleteButton onDelete={handleDelete} />
      </div>
    </div>
  )
}

export default ProductDetail