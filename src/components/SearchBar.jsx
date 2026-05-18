function SearchBar({ query, onChange }) {
  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Search by name, author or category..."
      value={query}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

export default SearchBar