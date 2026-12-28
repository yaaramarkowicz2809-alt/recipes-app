import { Link } from 'react-router-dom';
import { photoFor } from '../photos.js';
import { formatMinutes } from '../utils.js';
import { RatingSummary } from './Stars.jsx';

export default function RecipeCard({ recipe }) {
  return (
    <article className="card">
      <p className="card-tab">{recipe.category}</p>
      <div className="card-body">
        <img className="card-photo" src={photoFor(recipe)} alt="" width="900" height="675" />
        <h2>{recipe.title}</h2>
        <p className="card-facts">
          <span><span aria-hidden="true">🍽️</span> {recipe.cuisine}</span>
          <span><span aria-hidden="true">⏱️</span> {formatMinutes(recipe.prepMinutes)}</span>
        </p>
        <RatingSummary recipe={recipe} />
        <p className="card-description">{recipe.description}</p>
        <Link to={`/recipes/${recipe._id}`} className="button">
          למתכון המלא<span className="visually-hidden">: {recipe.title}</span>
        </Link>
      </div>
    </article>
  );
}
