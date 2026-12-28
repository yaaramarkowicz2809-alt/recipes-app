import { useState } from 'react';
import { CATEGORIES, CUISINES, SORTS, TIME_LIMITS } from '../constants.js';
import Field from './Field.jsx';

export default function RecipeFilters({ params, onChange, onClear }) {
  const [q, setQ] = useState(params.get('q') ?? '');
  const hasFilters = ['q', 'category', 'cuisine', 'maxMinutes'].some((key) => params.get(key));

  const select = (key) => ({
    value: params.get(key) ?? '',
    onChange: (event) => onChange(key, event.target.value),
  });

  function handleSubmit(event) {
    event.preventDefault();
    onChange('q', q.trim());
  }

  function handleClear() {
    setQ('');
    onClear();
  }

  return (
    <form className="filters" role="search" onSubmit={handleSubmit}>
      <div className="filters-search">
        <Field label="חיפוש לפי שם מתכון או רכיב" hideLabel>
          <input type="search" value={q} maxLength={100} placeholder="שם מתכון או רכיב, למשל עגבניות"
            onChange={(event) => setQ(event.target.value)} />
        </Field>
        <button className="button">חיפוש</button>
      </div>
      <div className="filters-selects">
        <Field label="קטגוריה">
          <select {...select('category')}>
            <option value="">הכול</option>
            {CATEGORIES.map((name) => <option key={name}>{name}</option>)}
          </select>
        </Field>
        <Field label="סוג אוכל">
          <select {...select('cuisine')}>
            <option value="">הכול</option>
            {CUISINES.map((name) => <option key={name}>{name}</option>)}
          </select>
        </Field>
        <Field label="זמן הכנה">
          <select {...select('maxMinutes')}>
            <option value="">ללא הגבלה</option>
            {TIME_LIMITS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
        </Field>
        <Field label="מיון">
          <select {...select('sort')} value={params.get('sort') ?? 'newest'}>
            {SORTS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
        </Field>
        {hasFilters && (
          <button type="button" className="button button-quiet" onClick={handleClear}>ניקוי הסינון</button>
        )}
      </div>
    </form>
  );
}
