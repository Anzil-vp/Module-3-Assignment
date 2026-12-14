import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart, TAX_RATE } from "../context/CartContext";
import CartItem from "../components/CartItem";

function Cart() {
  const { cartItems, subtotal, tax, total, clearCart } = useCart();
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  if (cartItems.length === 0) {
    return (
      <div className="container page-section empty-state">
        <h1>Your Cart is Empty</h1>
        <p>
          Looks like you haven&apos;t added any products yet. Explore our
          catalog to find something you love.
        </p>
        <Link to="/products" className="btn btn-primary">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container page-section">
      <div className="page-header cart-page-header">
        <div>
          <h1>Shopping Cart</h1>
          <p className="section-subtitle">
            Review your items before proceeding to checkout.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={clearCart}
        >
          Clear cart
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-items-list">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <aside className="order-summary" aria-label="Order summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Tax ({Math.round(TAX_RATE * 100)}%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>

          <div className="summary-row summary-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button
            type="button"
            className="btn btn-primary btn-lg summary-checkout-btn"
            onClick={() => setCheckoutNotice(true)}
          >
            Checkout
          </button>

          {checkoutNotice && (
            <p className="checkout-notice" role="status">
              Checkout will be connected to the backend in Phase 4.
            </p>
          )}

          <Link to="/products" className="continue-shopping-link">
            ← Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}

export default Cart;
