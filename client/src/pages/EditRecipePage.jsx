import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client.js';
import RecipeForm from '../components/RecipeForm.jsx';
import { ErrorState, Loading } from '../components/States.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

export default function EditRecipePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: recipe, error, reload } = useFetch(`/recipes/${id}`);
  usePageTitle('עריכת מתכון');

  const recipePath = `/recipes/${id}`;
  if (error) return <ErrorState error={error} onRetry={error.status === 404 ? undefined : reload} />;
  if (!recipe) return <Loading text="טוען את המתכון…" />;
  if (recipe.authorId._id !== user._id) return <Navigate to={recipePath} replace />;

  async function update(body) {
    await api(recipePath, { method: 'PUT', body });
    navigate(recipePath, { replace: true });
  }

  return (
    <div className="narrow">
      <h1>עריכת מתכון</h1>
      <RecipeForm recipe={recipe} submitLabel="שמירת השינויים" onSubmit={update} onCancel={() => navigate(recipePath)} />
    </div>
  );
}
