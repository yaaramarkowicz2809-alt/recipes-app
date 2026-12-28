import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { formatDate } from '../utils.js';
import ConfirmButton from './ConfirmButton.jsx';
import Field from './Field.jsx';
import { ErrorState, Loading } from './States.jsx';

function CommentForm({ initialText = '', label, submitLabel, onSave, onCancel }) {
  const [text, setText] = useState(initialText);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!text.trim()) return setError('צריך לכתוב משהו לפני השליחה');
    setError('');
    setSaving(true);
    try {
      await onSave({ text });
      setText('');
    } catch (err) {
      setError(err.fields.text ?? err.message);
    }
    setSaving(false);
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit} noValidate>
      <Field label={label} error={error}>
        <textarea rows={2} maxLength={1000} value={text} onChange={(event) => setText(event.target.value)} />
      </Field>
      <div className="actions">
        <button className="button" disabled={saving}>{saving ? 'שולח…' : submitLabel}</button>
        {onCancel && <button type="button" className="button button-quiet" onClick={onCancel}>ביטול</button>}
      </div>
    </form>
  );
}

export default function CommentSection({ recipeId }) {
  const { user } = useAuth();
  const location = useLocation();
  const { data: comments, loading, error, reload } = useFetch(`/recipes/${recipeId}/comments`);
  const [editingId, setEditingId] = useState(null);

  async function add(body) {
    await api(`/recipes/${recipeId}/comments`, { method: 'POST', body });
    reload();
  }
  async function update(body) {
    await api(`/comments/${editingId}`, { method: 'PUT', body });
    setEditingId(null);
    reload();
  }
  async function remove(id) {
    await api(`/comments/${id}`, { method: 'DELETE' });
    reload();
  }

  return (
    <section className="panel" aria-labelledby="comments-title">
      <h2 id="comments-title">תגובות ושאלות</h2>
      {!comments && loading && <Loading text="טוען תגובות…" />}
      {error && <ErrorState error={error} onRetry={reload} />}
      {comments && (
        <>
          {comments.length === 0 && <p className="muted">עדיין אין תגובות. אפשר לשאול כאן שאלה על המתכון.</p>}
          <ul className="feedback-list">
            {comments.map((comment) => (
              <li key={comment._id}>
                {editingId === comment._id ? (
                  <CommentForm label="עריכת התגובה" submitLabel="שמירה" initialText={comment.text}
                    onSave={update} onCancel={() => setEditingId(null)} />
                ) : (
                  <>
                    <p className="feedback-head">
                      <strong>{comment.userId.name}</strong>
                      <span className="muted">{formatDate(comment.createdAt)}</span>
                    </p>
                    <p className="feedback-text">{comment.text}</p>
                    {user?._id === comment.userId._id && (
                      <div className="actions">
                        <button type="button" className="link-button" onClick={() => setEditingId(comment._id)}>עריכה</button>
                        <ConfirmButton label="מחיקה" question="למחוק את התגובה?" className="link-button danger"
                          onConfirm={() => remove(comment._id)} />
                      </div>
                    )}
                  </>
                )}
              </li>
            ))}
          </ul>
          {user ? (
            <CommentForm label="תגובה חדשה" submitLabel="שליחה" onSave={add} />
          ) : (
            <p><Link to="/login" state={{ from: location.pathname }}>צריך להתחבר</Link> כדי להגיב.</p>
          )}
        </>
      )}
    </section>
  );
}
