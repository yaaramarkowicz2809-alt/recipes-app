import Pagination from './Pagination.jsx';
import RecipeCard from './RecipeCard.jsx';
import { ErrorState, Loading } from './States.jsx';

// One place for the loading, error, empty and list states of any recipe list.
export default function RecipeGrid({ result, empty, onPageChange }) {
  const { data, loading, error, reload } = result;
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (!data) return <Loading text="טוען מתכונים…" />;
  if (data.recipes.length === 0) return empty;
  return (
    <div aria-busy={loading} className={loading ? 'stale' : undefined}>
      <div className="grid">
        {data.recipes.map((recipe) => <RecipeCard key={recipe._id} recipe={recipe} />)}
      </div>
      <Pagination page={data.page} pages={data.pages} onChange={onPageChange} />
    </div>
  );
}
