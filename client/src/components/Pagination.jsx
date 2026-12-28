export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  return (
    <nav className="pagination" aria-label="עמודים">
      <button type="button" className="button button-quiet" disabled={page <= 1} onClick={() => onChange(page - 1)}>הקודם</button>
      <span>עמוד {page} מתוך {pages}</span>
      <button type="button" className="button button-quiet" disabled={page >= pages} onClick={() => onChange(page + 1)}>הבא</button>
    </nav>
  );
}
