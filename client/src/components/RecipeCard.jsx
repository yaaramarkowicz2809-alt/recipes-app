import { Link } from 'react-router-dom';
import { formatMinutes } from '../utils.js';
import DishArt from './DishArt.jsx';
import { RatingSummary } from './Stars.jsx';

export default function RecipeCard({ recipe }) {
  return (
    <article className="card">
      <DishArt category={recipe.category} cuisine={recipe.cuisine} />
      <div className="card-body">
        <p className="card-tags">
          {recipe.category}, {recipe.cuisine}
        </p>
        <h2>
          <Link to={`/recipes/${recipe._id}`}>{recipe.title}</Link>
        </h2>
        <p className="card-description">{recipe.description}</p>
        <div className="card-footer">
          <span className="card-time">{formatMinutes(recipe.prepMinutes)}</span>
          <RatingSummary recipe={recipe} />
        </div>
      </div>
    </article>
  );
}
