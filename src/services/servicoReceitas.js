const API_URL = 'https://www.themealdb.com/api/json/v1/1'

const mapearReceita = (meal) => ({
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

  return data.meals.map(mapearReceita)
}

export async function getMealById(id) {
  const response = await fetch(`${API_URL}/lookup.php?i=${id}`)

  if (!response.ok) {
    throw new Error('Erro ao buscar detalhes da receita')
  }

  const data = await response.json()

  return mapearReceita(data.meals[0])
}