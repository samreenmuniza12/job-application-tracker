export default function ApplicationFilters({
  searchQuery,
  statusFilter,
  sortOrder,
  onSearchChange,
  onStatusChange,
  onSortChange,
  onClear,
}) {
  const hasFilters =
    searchQuery !== "" || statusFilter !== "all" || sortOrder !== "newest";
  return (
    <div className="rt-filter-toolbar">
      <div className="rt-search-field">
        <label htmlFor="application-search" className="sr-only">
          Search applications
        </label>
        <span aria-hidden="true" className="rt-search-symbol">
          ⌕
        </span>
        <input
          id="application-search"
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search company or role..."
        />
      </div>
      <div className="rt-filter-field">
        <label htmlFor="status-filter" className="sr-only">
          Filter by status
        </label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(event) => onStatusChange(event.target.value)}
        >
          <option value="all">All statuses</option>
          {["Applied", "Interview", "Offer", "Rejected"].map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>
      <div className="rt-filter-field">
        <label htmlFor="sort-order" className="sr-only">
          Sort by applied date
        </label>
        <select
          id="sort-order"
          value={sortOrder}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>
      {hasFilters && (
        <button type="button" onClick={onClear} className="rt-clear-filters">
          Clear filters
        </button>
      )}
    </div>
  );
}
