import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { formatDate } from '../utils.js';
import ConfirmButton from './ConfirmButton.jsx';
import Field from './Field.jsx';
import { StarInput, Stars } from './Stars.jsx';
import { ErrorState, Loading } from './States.jsx';

function ReviewForm({ review, onSave, onCancel }) {
  const [rating, setRating] = useState(review?.rating ?? 0);
  const [text, setText] = useState(review?.text ?? '');
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!rating) return setErrors({ rating: 'צריך לבחור דירוג בין 1 ל־5' });
    setErrors({});
    setSaving(true);
    try {
      await onSave({ rating, text });
    } catch (err) {
      setErrors({ ...err.fields, form: err.message });
      setSaving(false);
    }
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit} noValidate>
      <StarInput value={rating} onChange={setRating} error={errors.rating} />
      <Field label="ביקורת (לא חובה)" error={errors.text}>
        <textarea rows={3} maxLength={1000} value={text} onChange={(event) => setText(event.target.value)} />
      </Field>
      {errors.form && <p className="form-error" role="alert">{errors.form}</p>}
      <div className="actions">
        <button className="button" disabled={saving}>{saving ? 'שומר…' : 'שמירת הביקורת'}</button>
        {onCancel && <button type="button" className="button button-quiet" onClick={onCancel}>ביטול</button>}
      </div>
    </form>
  );
}

export default function ReviewSection({ recipe, onRatingChange }) {
  const { user } = useAuth();
  const location = useLocation();
  const { data: reviews, loading, error, reload } = useFetch(`/recipes/${recipe._id}/reviews`);
  const [editing, setEditing] = useState(false);

  const mine = user && reviews?.find((review) => review.userId._id === user._id);
  const isAuthor = user?._id === recipe.authorId._id;

  async function save(body) {
    if (mine) await api(`/reviews/${mine._id}`, { method: 'PUT', body });
    else await api(`/recipes/${recipe._id}/reviews`, { method: 'POST', body });
    refresh();
  }
  async function remove() {
    await api(`/reviews/${mine._id}`, { method: 'DELETE' });
    refresh();
  }
  function refresh() {
    setEditing(false);
    reload();
    onRatingChange();
  }

  return (
    <section className="panel" aria-labelledby="reviews-title">
      <h2 id="reviews-title">ביקורות</h2>
      {!reviews && loading && <Loading text="טוען ביקורות…" />}
      {error && <ErrorState error={error} onRetry={reload} />}
      {reviews && (
        <>
          {!user && (
            <p><Link to="/login" state={{ from: location.pathname }}>צריך להתחבר</Link> כדי לכתוב ביקורת.</p>
          )}
          {user && !isAuthor && !mine && <ReviewForm onSave={save} />}
          {reviews.length === 0 && <p className="muted">עדיין אין ביקורות על המתכון הזה.</p>}
          <ul className="feedback-list">
            {reviews.map((review) => (
              <li key={review._id}>
                {review === mine && editing ? (
                  <ReviewForm review={review} onSave={save} onCancel={() => setEditing(false)} />
                ) : (
                  <>
                    <p className="feedback-head">
                      <strong>{review.userId.name}</strong>
                      <Stars rating={review.rating} />
                      <span className="muted">{formatDate(review.createdAt)}</span>
                    </p>
                    {review.text && <p className="feedback-text">{review.text}</p>}
                    {review === mine && (
                      <div className="actions">
                        <button type="button" className="link-button" onClick={() => setEditing(true)}>עריכה</button>
                        <ConfirmButton label="מחיקה" question="למחוק את הביקורת?" className="link-button danger" onConfirm={remove} />
                      </div>
                    )}
                  </>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
