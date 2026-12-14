import { Link } from "react-router-dom";
import useProducts from "../hooks/useProducts";
import ProductGrid from "../components/ProductGrid";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";

function Home() {
  const { data: products, loading, error, refetch } = useProducts();
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="container page-section">
      <section className="hero-banner">
        <div className="hero-content">
          <span className="hero-eyebrow">New Season Arrivals</span>
          <h1 className="hero-title">
            Everyday essentials, thoughtfully curated.
          </h1>
          <p className="hero-description">
            ShopNest brings together quality home goods, tech, accessories, and
            lifestyle staples in a calm, minimalist storefront.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary btn-lg">
              Shop Now
            </Link>
            <Link to="/contact" className="btn btn-secondary btn-lg">
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="hero-promo-card">
          <h3>Popular brands &amp; everyday value</h3>
          <p>
            Free standard delivery on orders over $50.00 and easy 30-day
            returns across our entire catalog.
          </p>
          <Link to="/products" className="text-link">
            Explore catalog →
          </Link>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-header">
          <div>
            <h2>Featured Products</h2>
            <p className="section-subtitle">
              Handpicked favorites from our latest collection
            </p>
          </div>
          <Link to="/products" className="text-link">
            View all products →
          </Link>
        </div>

        {loading && <Spinner label="Loading featured products..." />}
        {!loading && error && (
          <ErrorMessage message={error} onRetry={refetch} />
        )}
        {!loading && !error && <ProductGrid products={featuredProducts} />}
      </section>
    </div>
  );
}

export default Home;
