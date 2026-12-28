import { cloneElement, useId } from 'react';

// Connects a label and an error message to the single input passed as its child.
export default function Field({ label, error, hint, hideLabel = false, children }) {
  const id = useId();
  const noteId = `${id}-note`;
  const note = error || hint;
  return (
    <div className="field">
      <label htmlFor={id} className={hideLabel ? 'visually-hidden' : undefined}>{label}</label>
      {cloneElement(children, {
        id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': note ? noteId : undefined,
      })}
      {note && <p id={noteId} className={error ? 'field-error' : 'field-hint'}>{note}</p>}
    </div>
  );
}
