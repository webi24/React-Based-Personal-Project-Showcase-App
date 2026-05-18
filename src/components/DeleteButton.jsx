function DeleteButton({ onDelete }) {
  function handleClick() {
    if (window.confirm("Are you sure you want to delete this product?")) {
      onDelete()
    }
  }

  return (
    <button className="btn btn-danger" onClick={handleClick}>
      Delete
    </button>
  )
}

export default DeleteButton