import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  function closeMenu() {
    setMenuOpen(false);
  }

  function getNavLinkClass({ isActive }) {
    return isActive ? "nav-link active" : "nav-link";
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    const trimmed = searchTerm.trim();
    closeMenu();
    if (trimmed) {
      navigate(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/products");
    }
  }

  return (
    <header className="navbar-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span>
            ShopNest<span className="logo-dot">.</span>
          </span>
        </Link>

        <form className="navbar-search" onSubmit={handleSearchSubmit} role="search">
          <span className="navbar-search-icon" aria-hidden="true">
            ⌕
          </span>
          <label htmlFor="navbar-search-input" className="sr-only">
            Search products
          </label>
          <input
            id="navbar-search-input"
            type="search"
            className="navbar-search-input"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>

        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label="Toggle navigation menu"
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>

        <ul
          id="primary-navigation"
          className={`nav-links ${menuOpen ? "open" : ""}`}
        >
          <li>
            <NavLink to="/" end className={getNavLinkClass} onClick={closeMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/products"
              className={getNavLinkClass}
              onClick={closeMenu}
            >
              Products
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/cart"
              className={getNavLinkClass}
              onClick={closeMenu}
            >
              Cart
              <span
                className="cart-badge"
                aria-label={`${cartCount} items in cart`}
              >
                {cartCount}
              </span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={getNavLinkClass}
              onClick={closeMenu}
            >
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
