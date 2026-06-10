const API_URL = 'https://www.themealdb.com/api/json/v1/1'

const mapMeal = (meal) => ({
  id: meal.idMeal,
  title: meal.strMeal,
  image: meal.strMealThumb,
  category: meal.strCategory,
  instructions: meal.strInstructions,
})

export async function getMeals() {
  const response = await fetch(`${API_URL}/search.php?s=`)

  if (!response.ok) {
    throw new Error('Erro ao buscar receitas')
  }

  const data = await response.json()

  return data.meals.map(mapMeal)
}

export async function getMealById(id) {
  const response = await fetch(`${API_URL}/lookup.php?i=${id}`)

  if (!response.ok) {
    throw new Error('Erro ao buscar detalhes')
  }

  const data = await response.json()

  return mapMeal(data.meals[0])
}
