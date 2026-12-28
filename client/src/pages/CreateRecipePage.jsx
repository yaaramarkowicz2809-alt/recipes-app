import { useNavigate } from 'react-router-dom';
import { api } from '../api/client.js';
import RecipeForm from '../components/RecipeForm.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';

export default function CreateRecipePage() {
  const navigate = useNavigate();
  usePageTitle('מתכון חדש');

  async function create(body) {
    const recipe = await api('/recipes', { method: 'POST', body });
    navigate(`/recipes/${recipe._id}`, { replace: true });
  }

  return (
    <div className="narrow">
      <h1>מתכון חדש</h1>
      <RecipeForm submitLabel="פרסום המתכון" onSubmit={create} onCancel={() => navigate('/my-recipes')} />
    </div>
  );
}
