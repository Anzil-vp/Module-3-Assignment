import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function CartItem({ item }) {
  // Read actions directly from CartContext instead of prop drilling
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  const lineTotal = item.price * item.quantity;

  return (
    <article className="cart-item">
      <Link to={`/products/${item.id}`} className="cart-item-image-link">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="cart-item-image"
        />
      </Link>

      <div className="cart-item-info">
        <Link to={`/products/${item.id}`} className="cart-item-title">
          {item.title}
        </Link>
        <p className="cart-item-unit-price">
          Unit price: ${Number(item.price).toFixed(2)}
        </p>
      </div>

      <div className="cart-item-quantity">
        <button
          type="button"
          className="qty-btn"
          onClick={() => decreaseQuantity(item.id)}
          disabled={item.quantity <= 1}
          aria-label={`Decrease quantity of ${item.title}`}
        >
          −
        </button>
        <span className="qty-value" aria-live="polite">
          {item.quantity}
        </span>
        <button
          type="button"
          className="qty-btn"
          onClick={() => increaseQuantity(item.id)}
          aria-label={`Increase quantity of ${item.title}`}
        >
          +
        </button>
      </div>

      <div className="cart-item-total">${lineTotal.toFixed(2)}</div>

      <button
        type="button"
        className="btn btn-danger cart-remove-btn"
        onClick={() => removeFromCart(item.id)}
        aria-label={`Remove ${item.title} from cart`}
      >
        Remove
      </button>
    </article>
  );
}

export default CartItem;
