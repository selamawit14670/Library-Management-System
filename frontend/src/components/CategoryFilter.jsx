const CategoryFilter = ({
  categories,
  value,
  onChange
}) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="category-select"
    >
      <option value="">All Categories</option>

      {categories.map((category) => (
        <option
          key={category}
          value={category}
        >
          {category}
        </option>
      ))}
    </select>
  );
};

export default CategoryFilter;