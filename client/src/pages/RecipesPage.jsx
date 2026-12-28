import { useSearchParams } from 'react-router-dom';
import RecipeFilters from '../components/RecipeFilters.jsx';
import RecipeGrid from '../components/RecipeGrid.jsx';
import { EmptyState } from '../components/States.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

export default function RecipesPage() {
  // The filters live in the URL, so a search can be shared and survives a refresh.
  const [params, setParams] = useSearchParams();
  const result = useFetch(`/recipes?${params}`);
  usePageTitle();

  function change(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== 'page') next.delete('page');
    setParams(next);
  }

  return (
    <>
      <h1>מה מבשלים היום?</h1>
      <RecipeFilters key={params.get('q')} params={params} onChange={change} onClear={() => setParams({})} />
      <RecipeGrid
        result={result}
        onPageChange={(page) => { change('page', page); window.scrollTo(0, 0); }}
        empty={
          <EmptyState title="לא נמצאו מתכונים">
            <p>אפשר לשנות את החיפוש או לנקות את הסינון.</p>
          </EmptyState>
        }
      />
    </>
  );
}
