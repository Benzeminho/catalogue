import './Pagination.css';

function Pagination({ page, pages, onPageChange }) {
  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
      >
        ← Précédent
      </button>
      <span className="pagination-info">Page {page} sur {pages}</span>
      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= pages}
      >
        Suivant →
      </button>
    </nav>
  );
}

export default Pagination;
