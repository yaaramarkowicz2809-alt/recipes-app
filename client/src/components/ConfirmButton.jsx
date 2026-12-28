import { useState } from 'react';

// A destructive action that asks once more, in place, before it runs.
export default function ConfirmButton({ label, question, onConfirm, className = 'button button-danger' }) {
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function confirm() {
    setBusy(true);
    setError('');
    try {
      await onConfirm();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  if (!asking) {
    return <button type="button" className={className} onClick={() => setAsking(true)}>{label}</button>;
  }
  return (
    <span className="confirm" role="group" aria-label={question}>
      <span>{error || question}</span>
      <button type="button" className="button button-danger" onClick={confirm} disabled={busy} autoFocus>
        {busy ? 'מוחק…' : 'כן, למחוק'}
      </button>
      <button type="button" className="button button-quiet" onClick={() => setAsking(false)} disabled={busy}>ביטול</button>
    </span>
  );
}
