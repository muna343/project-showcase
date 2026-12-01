function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search Projects"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        aria-label="Search Projects"
      />
    </div>
  );
}

export default SearchBar;