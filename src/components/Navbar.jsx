import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">📚 Page &amp; Pen Admin</Link>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li><Link to="/add">Add Product</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar