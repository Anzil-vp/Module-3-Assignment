import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import useProducts from "../hooks/useProducts";
import CategoryFilter from "../components/CategoryFilter";
import ProductGrid from "../components/ProductGrid";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";

function Products() {
  const { data: products, loading, error, refetch } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const searchQuery = searchParams.get("q") || "";
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  function handleSearchChange(value) {
    if (value) {
      setSearchParams({ q: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container page-section">
      <div className="page-header">
        <h1>All Products</h1>
        <p className="section-subtitle">
          Browse our curated collection and filter by category or keyword.
        </p>
      </div>

      {loading ? (
        <Spinner label="Loading products..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={refetch} />
      ) : (
        <>
          <div className="products-controls">
            <div className="search-box-wrapper">
              <label htmlFor="product-search" className="sr-only">
                Search products by title
              </label>
              <input
                id="product-search"
                type="search"
                className="search-input"
                placeholder="Search products by title..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
              />
            </div>

            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </div>

          <p className="results-count">
            Showing {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
          </p>

          <ProductGrid products={filteredProducts} />
        </>
      )}
    </div>
  );
}

export default Products;
