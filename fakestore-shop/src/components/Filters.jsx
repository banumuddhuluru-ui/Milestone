export default function Filters({
  search,
  onSearch,
  categories,
  category,
  onCategory,
  sort,
  onSort,
}) {
  return (
    <div className="filters">
      <label className="field field--grow">
        <span>Search</span>
        <input
          type="search"
          placeholder="Search products by title"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </label>

      <label className="field">
        <span>Category</span>
        <select value={category} onChange={(e) => onCategory(e.target.value)}>
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Sort by</span>
        <select value={sort} onChange={(e) => onSort(e.target.value)}>
          <option value="default">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </label>
    </div>
  );
}
