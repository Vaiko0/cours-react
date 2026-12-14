import './Pagination.css'

function Pagination({ page, totalPages, onPageChange }) {
  return (
    <div className="pagination">
      <button
        className="btn"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        ← Avant
      </button>
      <span>Page {page} sur {totalPages}</span>
      <button
        className="btn"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Après le avant →
      </button>
    </div>
  )
}

export default Pagination
