import DishArt from './DishArt.jsx';

export function Loading({ text = 'טוען…' }) {
  return (
    <div className="state" role="status">
      <span className="spinner" aria-hidden="true" />
      <p>{text}</p>
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <div className="state" role="alert">
      <h2>משהו השתבש</h2>
      <p>{error.message}</p>
      {onRetry && <button type="button" className="button" onClick={onRetry}>לנסות שוב</button>}
    </div>
  );
}

export function EmptyState({ title, children }) {
  return (
    <div className="state">
      <DishArt category="מאפה" className="state-art" />
      <h2>{title}</h2>
      {children}
    </div>
  );
}
