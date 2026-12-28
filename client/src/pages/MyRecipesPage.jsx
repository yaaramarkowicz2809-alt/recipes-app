import { useState } from 'react';
import { Link } from 'react-router-dom';
import RecipeGrid from '../components/RecipeGrid.jsx';
import { EmptyState } from '../components/States.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

export default function MyRecipesPage() {
  const { user } = useAuth();
  const [page, setPage] = useState(1);
  const result = useFetch(`/recipes?author=${user._id}&page=${page}`);
  usePageTitle('המתכונים שלי');

  return (
    <>
      <div className="page-head">
        <h1>המתכונים שלי</h1>
        <Link to="/recipes/new" className="button">מתכון חדש</Link>
      </div>
      <RecipeGrid
        result={result}
        onPageChange={setPage}
        empty={
          <EmptyState title="עדיין לא פרסמת מתכונים">
            <p>המתכון הראשון שלך יופיע כאן.</p>
          </EmptyState>
        }
      />
    </>
  );
}
