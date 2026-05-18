import { useNavigate } from "react-router-dom"
import DeleteButton from "./DeleteButton"

function ProductCard({ product, onDelete }) {
  const navigate = useNavigate()

  return (
    <div className="product-card">
      <span className="category">{product.category}</span>
      <h3>{product.name}</h3>
      {product.author && <p className="author">by {product.author}</p>}
      <p className="desc">{product.description}</p>
      <p className="price">${Number(product.price).toFixed(2)}</p>
      <p className="stock">Stock: {product.stock}</p>
      <div className="card-actions">
        <button
          className="btn btn-secondary"
          onClick={() => navigate(`/products/${product.id}`)}
        >
          View / Edit
        </button>
        <DeleteButton onDelete={() => onDelete(product.id)} />
      </div>
    </div>
  )
}

export default ProductCard