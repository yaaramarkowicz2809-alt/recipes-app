import { CATEGORIES, CUISINES, SORTS, TIME_LIMITS } from '../constants.js';
import { CATEGORY_PHOTOS } from '../photos.js';
import Field from './Field.jsx';

export default function RecipeFilters({ params, onChange, onClear }) {
  const category = params.get('category');
  const hasFilters = ['q', 'category', 'cuisine', 'maxMinutes'].some((key) => params.get(key));

  const select = (key) => ({
    value: params.get(key) ?? '',
    onChange: (event) => onChange(key, event.target.value),
  });

  return (
    <div className="filters">
      <div className="categories" role="group" aria-label="קטגוריה">
        {CATEGORIES.map((name) => (
          <button key={name} type="button" className="category" aria-pressed={name === category}
            onClick={() => onChange('category', name === category ? '' : name)}>
            <img src={CATEGORY_PHOTOS[name]} alt="" />
            {name}
          </button>
        ))}
      </div>
      <div className="filters-selects">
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
          <button type="button" className="button button-quiet" onClick={onClear}>ניקוי הסינון</button>
        )}
      </div>
    </div>
  );
}
