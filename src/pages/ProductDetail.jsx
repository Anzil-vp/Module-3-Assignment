import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import useProduct from "../hooks/useProduct";
import { useCart } from "../context/CartContext";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";

function formatCategory(category) {
  if (!category) return "";
  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function ProductDetail() {
  const { id } = useParams();
  const { data: product, loading, error, notFound, refetch } = useProduct(id);
  const { addToCart } = useCart();

  const [selectedImage, setSelectedImage] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [activeTab, setActiveTab] = useState("reviews");

  useEffect(() => {
    if (!addedFeedback) return undefined;
    const timer = setTimeout(() => setAddedFeedback(false), 1500);
    return () => clearTimeout(timer);
  }, [addedFeedback]);

  function handleAddToCart() {
    if (!product) return;
    addToCart(product, quantity);
    setAddedFeedback(true);
  }

  if (loading) {
    return (
      <div className="container page-section">
        <Spinner label="Loading product details..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container page-section">
        <ErrorMessage message={error} onRetry={refetch} />
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <div className="container page-section empty-state">
        <h1>Product not found</h1>
        <p>
          The product you are looking for does not exist or may have been
          removed.
        </p>
        <Link to="/products" className="btn btn-primary">
          ← Back to products
        </Link>
      </div>
    );
  }

  const galleryImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.thumbnail];
  const activeImage = galleryImages.includes(selectedImage)
    ? selectedImage
    : galleryImages[0];
  const isInStock = product.stock > 0;
  const reviews = Array.isArray(product.reviews) ? product.reviews : [];

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => Math.round(r.rating) === star).length,
  }));

  return (
    <div className="container page-section">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/products">Products</Link>
        <span aria-hidden="true">›</span>
        <span>{formatCategory(product.category)}</span>
        <span aria-hidden="true">›</span>
        <span className="breadcrumb-current">{product.title}</span>
      </nav>

      <div className="product-detail-layout">
        <div className="product-gallery">
          <div className="product-main-image-wrap">
            <img
              src={activeImage}
              alt={product.title}
              className="product-main-image"
            />
          </div>

          {galleryImages.length > 1 && (
            <div className="product-thumbnails">
              {galleryImages.map((imgUrl, index) => (
                <button
                  key={imgUrl}
                  type="button"
                  className={`thumbnail-btn ${
                    activeImage === imgUrl ? "active" : ""
                  }`}
                  onClick={() => setSelectedImage(imgUrl)}
                  aria-label={`View image ${index + 1} of ${product.title}`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.title} view ${index + 1}`}
                    className="thumbnail-img"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="product-detail-info">
          <div className="detail-brand-row">
            <span className="product-brand">
              {product.brand || formatCategory(product.category)}
            </span>
            <span className="product-sku">
              {product.sku || `SN-${String(product.id).padStart(4, "0")}`}
            </span>
          </div>

          <h1 className="detail-title">{product.title}</h1>

          <div className="detail-rating-stock">
            <span className="product-rating">
              <span className="star-icon" aria-hidden="true">
                ★★★★★
              </span>{" "}
              {Number(product.rating).toFixed(1)}
              {reviews.length > 0 && ` (${reviews.length} reviews)`}
            </span>
            <span
              className={`stock-badge ${isInStock ? "in-stock" : "out-of-stock"}`}
            >
              {isInStock
                ? `In Stock (${product.stock} available)`
                : "Out of Stock"}
            </span>
          </div>

          <p className="detail-price">${Number(product.price).toFixed(2)}</p>

          <p className="detail-description">{product.description}</p>

          <div className="detail-purchase-stack">
            <div className="detail-quantity">
              <label htmlFor="detail-qty">Quantity</label>
              <div className="qty-control">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span id="detail-qty" className="qty-value">
                  {quantity}
                </span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() =>
                    setQuantity((q) =>
                      product.stock ? Math.min(product.stock, q + 1) : q + 1
                    )
                  }
                  disabled={
                    !isInStock || (product.stock && quantity >= product.stock)
                  }
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              className={`btn btn-primary btn-lg detail-add-btn ${
                addedFeedback ? "btn-added" : ""
              }`}
              onClick={handleAddToCart}
              disabled={!isInStock}
            >
              {addedFeedback ? "Added to cart ✓" : "Add to cart"}
            </button>

            <p className="delivery-note">
              Free delivery on orders over $50.00
            </p>
          </div>
        </div>
      </div>

      <section className="detail-tabs-section">
        <div className="detail-tabs" role="tablist" aria-label="Product information">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "details"}
            className={`tab-btn ${activeTab === "details" ? "active" : ""}`}
            onClick={() => setActiveTab("details")}
          >
            Details
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "reviews"}
            className={`tab-btn ${activeTab === "reviews" ? "active" : ""}`}
            onClick={() => setActiveTab("reviews")}
          >
            Reviews ({reviews.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "shipping"}
            className={`tab-btn ${activeTab === "shipping" ? "active" : ""}`}
            onClick={() => setActiveTab("shipping")}
          >
            Shipping
          </button>
        </div>

        {activeTab === "details" && (
          <div className="detail-tab-panel">
            <p className="detail-description">{product.description}</p>
            <p className="section-subtitle">
              Category: <strong>{formatCategory(product.category)}</strong>
              {product.brand ? (
                <>
                  {" · "}Brand: <strong>{product.brand}</strong>
                </>
              ) : null}
            </p>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="reviews-layout">
            <div className="reviews-list">
              {reviews.length === 0 ? (
                <p className="section-subtitle">
                  No customer reviews yet for this product.
                </p>
              ) : (
                reviews.map((review, index) => (
                  <article
                    key={`${review.reviewerName}-${index}`}
                    className="review-card"
                  >
                    <div className="review-header">
                      <span className="review-author">
                        {review.reviewerName}
                      </span>
                      <span className="review-date">
                        {review.date
                          ? new Date(review.date).toLocaleDateString()
                          : ""}
                      </span>
                    </div>
                    <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                      {"★".repeat(Math.round(review.rating))}
                      {"☆".repeat(5 - Math.round(review.rating))}
                    </div>
                    <p className="review-comment">{review.comment}</p>
                  </article>
                ))
              )}
            </div>

            <aside className="reviews-sidebar">
              <div className="rating-summary-box">
                <div className="rating-big">
                  <span className="star-icon" aria-hidden="true">
                    ★★★★★
                  </span>
                  <span>{Number(product.rating).toFixed(1)}</span>
                </div>

                {ratingCounts.map(({ star, count }) => {
                  const pct =
                    reviews.length > 0
                      ? Math.round((count / reviews.length) * 100)
                      : 0;
                  return (
                    <div key={star} className="rating-bar-row">
                      <span>{star}</span>
                      <div className="rating-bar-track">
                        <div
                          className="rating-bar-fill"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span>{count}</span>
                    </div>
                  );
                })}
              </div>

              <div className="nude-callout-card">
                <h4>Popular brands with seasonal offers</h4>
                <p>
                  Enjoy curated collections and complimentary delivery on
                  orders over $50.00.
                </p>
              </div>
            </aside>
          </div>
        )}

        {activeTab === "shipping" && (
          <div className="detail-tab-panel">
            <p className="detail-description">
              {product.shippingInformation ||
                "Ships within 1–2 business days. Free standard shipping on orders over $50.00."}
            </p>
            {product.returnPolicy && (
              <p className="section-subtitle">
                Return policy: <strong>{product.returnPolicy}</strong>
              </p>
            )}
          </div>
        )}
      </section>

      <Link to="/products" className="back-link">
        ← Back to products
      </Link>
    </div>
  );
}

export default ProductDetail;
