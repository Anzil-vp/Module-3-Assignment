function formatCategoryLabel(category) {
  if (category === "All") return "All";
  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function CategoryFilter({ categories, selectedCategory, onSelect }) {
  return (
    <div className="category-filter" role="group" aria-label="Filter products by category">
      {categories.map((category) => {
        const isActive = selectedCategory === category;
        return (
          <button
            key={category}
            type="button"
            className={`filter-btn ${isActive ? "active" : ""}`}
            onClick={() => onSelect(category)}
            aria-pressed={isActive}
          >
            {formatCategoryLabel(category)}
          </button>
        );
      })}
    </div>
  );
}

export default CategoryFilter;
