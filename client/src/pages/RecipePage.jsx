import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client.js';
import CommentSection from '../components/CommentSection.jsx';
import ConfirmButton from '../components/ConfirmButton.jsx';
import ReviewSection from '../components/ReviewSection.jsx';
import { RatingSummary } from '../components/Stars.jsx';
import { ErrorState, Loading } from '../components/States.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { photoFor } from '../photos.js';
import { formatMinutes } from '../utils.js';

export default function RecipePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: recipe, error, reload } = useFetch(`/recipes/${id}`);
  usePageTitle(recipe?.title);

  if (error) return <ErrorState error={error} onRetry={error.status === 404 ? undefined : reload} />;
  if (!recipe) return <Loading text="טוען את המתכון…" />;

  async function remove() {
    await api(`/recipes/${id}`, { method: 'DELETE' });
    navigate('/my-recipes', { replace: true });
  }

  return (
    <article className="recipe">
      <header className="recipe-head">
        <img className="recipe-photo" src={photoFor(recipe)} alt="" width="900" height="675" />
        <div className="recipe-intro">
          <p className="card-tags">
            {recipe.category}, {recipe.cuisine}
          </p>
          <h1>{recipe.title}</h1>
          <p className="recipe-description">{recipe.description}</p>
          <p className="recipe-meta">
            <span className="card-time">{formatMinutes(recipe.prepMinutes)}</span>
            <RatingSummary recipe={recipe} />
            <span className="muted">מאת {recipe.authorId.name}</span>
          </p>
          {user?._id === recipe.authorId._id && (
            <div className="actions">
              <Link to={`/recipes/${id}/edit`} className="button button-quiet">
                עריכת המתכון
              </Link>
              <ConfirmButton
                label="מחיקת המתכון"
                question="למחוק את המתכון עם כל הביקורות והתגובות?"
                onConfirm={remove}
              />
            </div>
          )}
        </div>
      </header>
      <div className="recipe-body">
        <section className="panel ingredients" aria-labelledby="ingredients-title">
          <h2 id="ingredients-title">רכיבים</h2>
          <ul>
            {recipe.ingredients.map((ingredient, i) => (
              <li key={i}>
                <span>{ingredient.name}</span>
                <span className="muted">
                  {ingredient.quantity} {ingredient.unit}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section className="panel" aria-labelledby="steps-title">
          <h2 id="steps-title">אופן ההכנה</h2>
          <ol className="steps">
            {recipe.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
      <ReviewSection recipe={recipe} onRatingChange={reload} />
      <CommentSection recipeId={recipe._id} />
    </article>
  );
}
