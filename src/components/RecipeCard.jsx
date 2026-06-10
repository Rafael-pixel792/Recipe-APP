import { Link } from 'react-router-dom'

function RecipeCard({ recipe }) {
  return (
    <div className='card'>
      <img src={recipe.image} alt={recipe.title} />

      <h3>{recipe.title}</h3>

      <p>{recipe.category}</p>

      <Link to={`/recipe/${recipe.id}`}>
        Ver detalhes
      </Link>
    </div>
  )
}

export default RecipeCard
