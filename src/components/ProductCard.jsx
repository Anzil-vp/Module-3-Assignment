import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return undefined;
    const timer = setTimeout(() => setAdded(false), 1200);
    return () => clearTimeout(timer);
  }, [added]);

  function handleAddToCart() {
    addToCart(product);
    setAdded(true);
  }

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card-image-link">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-card-image"
          loading="lazy"
        />
      </Link>

      <div className="product-card-body">
        <span className="product-category">{product.category}</span>

        <Link to={`/products/${product.id}`} className="product-card-title-link">
          <h3 className="product-card-title">{product.title}</h3>
        </Link>

        <div className="product-card-meta">
          <span className="product-price">${Number(product.price).toFixed(2)}</span>
          <span className="product-rating" aria-label={`Rated ${product.rating} out of 5`}>
            <span className="star-icon" aria-hidden="true">★</span>{" "}
            {Number(product.rating).toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          className={`btn btn-primary product-add-btn ${added ? "btn-added" : ""}`}
          onClick={handleAddToCart}
        >
          {added ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
