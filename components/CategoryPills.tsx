type CategoryPillsProps = {
  categories: string[];
  activeCategory: string;
};

export function CategoryPills({ categories, activeCategory }: CategoryPillsProps) {
  return (
    <div className="category-pills">
      {categories.map((category) => (
        <button
          key={category}
          className={`category-pill ${
            activeCategory === category ? "category-pill--active" : ""
          }`}
          type="button"
        >
          {category}
        </button>
      ))}
    </div>
  );
}
