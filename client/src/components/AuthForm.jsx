import { useState } from 'react';
import Field from './Field.jsx';

// Shared by the login and register pages, which differ only in their fields and rules.
export default function AuthForm({ fields, validate, submitLabel, onSubmit }) {
  const [values, setValues] = useState(() => Object.fromEntries(fields.map(({ name }) => [name, ''])));
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError('');
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setBusy(true);
    try {
      await onSubmit(values);
    } catch (err) {
      setErrors(err.fields);
      setFormError(err.message);
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {fields.map(({ name, label, hint, ...inputProps }) => (
        <Field key={name} label={label} hint={hint} error={errors[name]}>
          <input {...inputProps} name={name} value={values[name]}
            onChange={(event) => setValues({ ...values, [name]: event.target.value })} />
        </Field>
      ))}
      {formError && <p className="form-error" role="alert">{formError}</p>}
      <button className="button" disabled={busy}>{busy ? 'רק רגע…' : submitLabel}</button>
    </form>
  );
}
