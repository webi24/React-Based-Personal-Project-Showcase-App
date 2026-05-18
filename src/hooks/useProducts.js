import { useState, useEffect } from "react"

const BASE_URL = "http://localhost:3001/products"

function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(BASE_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products")
        return res.json()
      })
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  function addProduct(newProduct) {
    fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    })
      .then((res) => res.json())
      .then((saved) => setProducts((prev) => [...prev, saved]))
      .catch((err) => setError(err.message))
  }

  function updateProduct(id, changes) {
    fetch(`${BASE_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(changes),
    })
      .then((res) => res.json())
      .then((updated) =>
        setProducts((prev) =>
          prev.map((p) => (p.id === id ? updated : p))
        )
      )
      .catch((err) => setError(err.message))
  }

  function deleteProduct(id) {
    fetch(`${BASE_URL}/${id}`, { method: "DELETE" })
      .then(() =>
        setProducts((prev) => prev.filter((p) => p.id !== id))
      )
      .catch((err) => setError(err.message))
  }

  return { products, loading, error, addProduct, updateProduct, deleteProduct }
}

export default useProducts