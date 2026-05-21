export default function Pagination({ page, setPage, total, perPage }) {
  const pages = Math.ceil(total / perPage);

  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Prev
      </button>

      <span>{page} / {pages}</span>

      <button
        disabled={page === pages}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
}