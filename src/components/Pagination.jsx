import React from "react";

function Pagination(props) {
  const {
    totalItems,
    itemsPerPage,
    currentPage,
    onPageChange,
    className = "",
  } = props;

  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  if (totalPages === 1) return null;
  const pages = [];
  for (let page = 1; page <= totalPages; page++) pages.push(page);
  return (
    <nav
      className={`d-flex align-items-center gap-2 ${className}`}
      aria-label="Products pagination"
    >
      <button
        className="btn btn-sm btn-outline-secondary"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        aria-label="previous page"
      >
        Prev
      </button>
      <div className="flex gap-1" role="list">
        {pages.map((p) => (
          <button
            key={p}
            role="listitem"
            onClick={() => onPageChange(p)}
            className={`btn btn-sm me-2 ${
              p === currentPage ? "btn-primary" : "btn-outline-secondary"
            }`}
            aria-current={p === currentPage ? "page" : undefined}
          >
            {p}
          </button>
        ))}
      </div>
      <button
        className="btn btn-sm btn-outline-secondary"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        aria-label="next page"
      >
        Next
      </button>
    </nav>
  );
}

export default Pagination;
