import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, CUISINES, UNITS } from '../constants.js';
import { validateRecipe } from '../validation.js';
import Field from './Field.jsx';

// Rows need a stable key, so removing one does not mix up the others.
let nextKey = 0;
const newIngredient = (values) => ({ key: nextKey++, name: '', quantity: '', unit: UNITS[0], ...values });
const newStep = (text = '') => ({ key: nextKey++, text });

function toFormValues(recipe) {
  return {
    title: recipe?.title ?? '',
    description: recipe?.description ?? '',
    category: recipe?.category ?? '',
    cuisine: recipe?.cuisine ?? '',
    prepMinutes: recipe?.prepMinutes ?? '',
    ingredients: recipe?.ingredients.map(newIngredient) ?? [newIngredient()],
    steps: recipe?.steps.map((text) => newStep(text)) ?? [newStep()],
  };
}

function toRequestBody(values) {
  return {
    ...values,
    prepMinutes: Number(values.prepMinutes),
    ingredients: values.ingredients.map(({ name, quantity, unit }) => ({ name, quantity: Number(quantity), unit })),
    steps: values.steps.map((step) => step.text),
  };
}

export default function RecipeForm({ recipe, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => toFormValues(recipe));
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const formRef = useRef(null);

  // Take the user to the first field that needs fixing.
  useEffect(() => {
    if (Object.keys(errors).length) formRef.current.querySelector('[aria-invalid]')?.focus();
  }, [errors]);

  const input = (name) => ({
    value: values[name],
    onChange: (event) => setValues({ ...values, [name]: event.target.value }),
  });

  function changeRow(list, key, change) {
    setValues({ ...values, [list]: values[list].map((row) => (row.key === key ? { ...row, ...change } : row)) });
  }
  function addRow(list, row) {
    setValues({ ...values, [list]: [...values[list], row] });
  }
  function removeRow(list, key) {
    // Row errors are stored by position, which changes when a row is removed.
    setErrors({});
    setValues({ ...values, [list]: values[list].filter((row) => row.key !== key) });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError('');
    const found = validateRecipe(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSaving(true);
    try {
      await onSubmit(toRequestBody(values));
    } catch (err) {
      setErrors(err.fields);
      setFormError(err.message);
      setSaving(false);
    }
  }

  return (
    <form ref={formRef} className="panel form" onSubmit={handleSubmit} noValidate>
      <Field label="שם המתכון" error={errors.title}>
        <input type="text" maxLength={100} {...input('title')} />
      </Field>
      <Field label="תיאור" error={errors.description}>
        <textarea rows={3} maxLength={1000} {...input('description')} />
      </Field>
      <div className="form-row">
        <Field label="קטגוריה" error={errors.category}>
          <select {...input('category')}>
            <option value="">בחירה</option>
            {CATEGORIES.map((name) => <option key={name}>{name}</option>)}
          </select>
        </Field>
        <Field label="סוג אוכל" error={errors.cuisine}>
          <select {...input('cuisine')}>
            <option value="">בחירה</option>
            {CUISINES.map((name) => <option key={name}>{name}</option>)}
          </select>
        </Field>
        <Field label="זמן הכנה בדקות" error={errors.prepMinutes}>
          <input type="number" min={1} max={1440} {...input('prepMinutes')} />
        </Field>
      </div>

      <fieldset>
        <legend>רכיבים</legend>
        {values.ingredients.map((row, i) => (
          <div key={row.key} className="ingredient-row">
            <Field label={`שם רכיב ${i + 1}`} hideLabel error={errors[`ingredients[${i}].name`]}>
              <input type="text" placeholder="רכיב" maxLength={100} value={row.name}
                onChange={(event) => changeRow('ingredients', row.key, { name: event.target.value })} />
            </Field>
            <Field label={`כמות לרכיב ${i + 1}`} hideLabel error={errors[`ingredients[${i}].quantity`]}>
              <input type="number" placeholder="כמות" min={0} step="any" value={row.quantity}
                onChange={(event) => changeRow('ingredients', row.key, { quantity: event.target.value })} />
            </Field>
            <Field label={`יחידת מידה לרכיב ${i + 1}`} hideLabel error={errors[`ingredients[${i}].unit`]}>
              <select value={row.unit}
                onChange={(event) => changeRow('ingredients', row.key, { unit: event.target.value })}>
                {UNITS.map((unit) => <option key={unit}>{unit}</option>)}
              </select>
            </Field>
            <button type="button" className="remove-row" aria-label={`הסרת רכיב ${i + 1}`}
              disabled={values.ingredients.length === 1} onClick={() => removeRow('ingredients', row.key)}>✕</button>
          </div>
        ))}
        {values.ingredients.length < 50 && (
          <button type="button" className="button button-quiet"
            onClick={() => addRow('ingredients', newIngredient())}>הוספת רכיב</button>
        )}
      </fieldset>

      <fieldset>
        <legend>שלבי הכנה</legend>
        {values.steps.map((row, i) => (
          <div key={row.key} className="step-row">
            <span className="step-number" aria-hidden="true">{i + 1}</span>
            <Field label={`שלב ${i + 1}`} hideLabel error={errors[`steps[${i}]`]}>
              <textarea rows={2} maxLength={1000} placeholder="מה עושים בשלב הזה?" value={row.text}
                onChange={(event) => changeRow('steps', row.key, { text: event.target.value })} />
            </Field>
            <button type="button" className="remove-row" aria-label={`הסרת שלב ${i + 1}`}
              disabled={values.steps.length === 1} onClick={() => removeRow('steps', row.key)}>✕</button>
          </div>
        ))}
        {values.steps.length < 50 && (
          <button type="button" className="button button-quiet"
            onClick={() => addRow('steps', newStep())}>הוספת שלב</button>
        )}
      </fieldset>

      {formError && <p className="form-error" role="alert">{formError}</p>}
      <div className="actions">
        <button className="button" disabled={saving}>{saving ? 'שומר…' : submitLabel}</button>
        <button type="button" className="button button-quiet" onClick={onCancel}>ביטול</button>
      </div>
    </form>
  );
}
