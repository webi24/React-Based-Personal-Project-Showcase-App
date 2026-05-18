import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import LandingPage from "./pages/LandingPage"
import ProductsPage from "./pages/ProductsPage"
import AddProductPage from "./pages/AddProductPage"
import ProductDetail from "./pages/ProductDetail"
import useProducts from "./hooks/useProducts"
import "./styles/App.css"

function App() {
  const { products, loading, error, addProduct, updateProduct, deleteProduct } =
    useProducts()

  return (
    <BrowserRouter>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/products"
            element={
              <ProductsPage
                products={products}
                loading={loading}
                error={error}
                onDelete={deleteProduct}
              />
            }
          />
          <Route
            path="/add"
            element={<AddProductPage onAdd={addProduct} />}
          />
          <Route
            path="/products/:id"
            element={
              <ProductDetail
                products={products}
                onUpdate={updateProduct}
                onDelete={deleteProduct}
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App