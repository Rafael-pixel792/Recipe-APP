import { useEffect, useState } from 'react'

import RecipeCard from '../components/RecipeCard'
import SearchBar from '../components/SearchBar'
import Loading from '../components/Loading'

import { getMeals } from '../services/mealService'


const traduzirCategoria = (categoria) => {
  const categorias = {
    "Dessert": "Sobremesa",
    "Vegetarian": "Vegetariano",
    "Chicken": "Frango",
    "Beef": "Carne Bovina",
    "Side": "Acompanhamento",
    "Seafood": "Frutos do Mar",
    "Miscellaneous": "Variados",
    "Lamb": "Cordeiro",
    "Pork": "Porco",
    "Pasta": "Massa",
    "Starter": "Entrada",
    "Vegan": "Vegano",
    "Breakfast": "Café da Manhã",
    "Goat": "Cabra"
  };
  return categorias[categoria] || categoria;
};

const traduzirTitulo = (titulo) => {
  const titulos = {
    "Flan": "Pudim (Flan)",
    "Ezme": "Salada Ezme",
    "kabse": "Kabse (Arroz com Frango)",
    "Satee": "Espetinho Satee",
    "Jajek": "Molho Jajek (Iogurte)",
    "Asado": "Churrasco Asado",
    "Migas": "Migas Tradicionais",
    "Sushi": "Sushi",
    "Cacik": "Sopa Cacik",
    "Locro": "Gisado Locro",
    "Burek": "Folhado Burek",
    "Grits": "Mingau de Milho (Grits)",
    "Arepa": "Arepa",
    "Firni": "Doce Firni",
    "Corba": "Sopa Corba",
    "Borsch": "Sopa Borsch",
    "Hummus": "Homus (Pasta de Grão-de-Bico)",
    "Kumpir": "Batata Recheada Kumpir",
    "Knafeh": "Sobremesa Knafeh",
    "Tamiya": "Bolinho Tamiya",
    "Bistek": "Bife Acebolado (Bistek)",
    "Paella": "Paella de Frutos do Mar",
    "Fainá": "Massa Fainá",
    "Big Mac": "Hambúrguer Big Mac",
    "Falafel": "Bolinho de Falafel"
  };
  
  return titulos[titulo] || titulo;
};

function Recipes() {
  const [recipes, setRecipes] = useState([])
  const [filteredRecipes, setFilteredRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadRecipes() {
      try {
        setLoading(true)
        const data = await getMeals()

        if (!cancelled) {
          // Tradução instantânea rodando localmente no navegador
          const dadosTraduzidos = data.map((recipe) => ({
            ...recipe,
            title: traduzirTitulo(recipe.title),
            category: traduzirCategoria(recipe.category)
          }));

          setRecipes(dadosTraduzidos)
          setFilteredRecipes(dadosTraduzidos)
        }
      } catch (err) {
        setError('Erro ao carregar receitas')
      } finally {
        setLoading(false)
      }
    }

    loadRecipes()

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const filtered = recipes.filter((recipe) =>
      recipe.title.toLowerCase().includes(search.toLowerCase())
    )

    setFilteredRecipes(filtered)
  }, [search, recipes])

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <h2>{error}</h2>
  }

  return (
    <div className='container'>
      <h2>Lista de Receitas</h2>

      <SearchBar
        value={search}
        onChange={setSearch}
      />

      <div className='grid'>
        {filteredRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
          />
        ))}
      </div>
    </div>
  )
}

export default Recipes