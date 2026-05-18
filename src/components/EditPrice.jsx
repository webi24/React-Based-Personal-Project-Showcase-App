import { useState } from "react"

function EditPrice({ currentPrice, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [newPrice, setNewPrice] = useState(currentPrice)

  function handleSave() {
    const parsed = parseFloat(newPrice)
    if (isNaN(parsed) || parsed <= 0) {
      alert("Please enter a valid price")
      return
    }
    onUpdate({ price: parsed })
    setIsEditing(false)
  }

  if (!isEditing) {
    return (
      <div>
        <p className="price-display">${Number(currentPrice).toFixed(2)}</p>
        <button className="btn btn-warning" onClick={() => setIsEditing(true)}>
          Edit Price
        </button>
      </div>
    )
  }

  return (
    <div className="edit-price-form">
      <input
        type="number"
        step="0.01"
        value={newPrice}
        onChange={(e) => setNewPrice(e.target.value)}
      />
      <button className="btn btn-primary" onClick={handleSave}>Save</button>
      <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
    </div>
  )
}

export default EditPrice