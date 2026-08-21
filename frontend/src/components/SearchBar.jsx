const SearchBar = ({ value, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Search by title, author, or ISBN..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="search-input"
    />
  );
};

export default SearchBar;