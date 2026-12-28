import { formatReviewCount } from '../utils.js';

export function Stars({ rating }) {
  return (
    <span className="stars" role="img" aria-label={`${rating} מתוך 5 כוכבים`}>
      <span className="stars-fill" style={{ width: `${(rating / 5) * 100}%` }}>★★★★★</span>
      <span className="stars-base">★★★★★</span>
    </span>
  );
}

export function RatingSummary({ recipe }) {
  if (!recipe.reviewCount) return <span className="muted">עדיין אין דירוג</span>;
  return (
    <span className="rating-summary">
      <Stars rating={recipe.averageRating} />
      <strong>{recipe.averageRating.toFixed(1)}</strong>
      <span className="muted">({formatReviewCount(recipe.reviewCount)})</span>
    </span>
  );
}

export function StarInput({ value, onChange, error }) {
  return (
    <fieldset className="star-input">
      <legend>הדירוג שלך</legend>
      <div>
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} className={n <= value ? 'on' : undefined}>
            <input type="radio" name="rating" value={n} checked={value === n} onChange={() => onChange(n)} />
            <span aria-hidden="true">★</span>
            <span className="visually-hidden">{n} מתוך 5</span>
          </label>
        ))}
      </div>
      {error && <p className="field-error">{error}</p>}
    </fieldset>
  );
}
