import { useEffect, useState } from 'react'

import CartaoReceita from '../components/CartaoReceita'
import BarraPesquisa from '../components/BarraPesquisa'
import Carregando from '../components/Carregando'

import { getMeals } from '../services/servicoReceitas'

const traduzirCategoria = (categoria) => {
  const categorias = {
    Dessert: 'Sobremesa',
    Vegetarian: 'Vegetariano',
    Chicken: 'Frango',
    Beef: 'Carne Bovina',
    Side: 'Acompanhamento',
    Seafood: 'Frutos do Mar',
    Miscellaneous: 'Variados',
    Lamb: 'Cordeiro',
    Pork: 'Porco',
    Pasta: 'Massa',
    Starter: 'Entrada',
    Vegan: 'Vegano',
    Breakfast: 'Café da Manhã',
    Goat: 'Cabra'
  }

  return categorias[categoria] || categoria
}

const traduzirTitulo = (titulo) => {
  const titulos = {
    Flan: 'Pudim (Flan)',
    Ezme: 'Salada Ezme',
    kabse: 'Kabse (Arroz com Frango)',
    Satee: 'Espetinho Satee',
    Jajek: 'Molho Jajek (Iogurte)',
    Asado: 'Churrasco Asado',
    Migas: 'Migas Tradicionais',
    Sushi: 'Sushi',
    Cacik: 'Sopa Cacik',
    Locro: 'Gisado Locro',
    Burek: 'Folhado Burek',
    Grits: 'Mingau de Milho (Grits)',
    Arepa: 'Arepa',
    Firni: 'Doce Firni',
    Corba: 'Sopa Corba',
    Borsch: 'Sopa Borsch',
    Hummus: 'Homus (Pasta de Grão-de-Bico)',
    Kumpir: 'Batata Recheada Kumpir',
    Knafeh: 'Sobremesa Knafeh',
    Tamiya: 'Bolinho Tamiya',
    Bistek: 'Bife Acebolado (Bistek)',
    Paella: 'Paella de Frutos do Mar',
    'Big Mac': 'Hambúrguer Big Mac',
    Falafel: 'Bolinho de Falafel'
  }

  return titulos[titulo] || titulo
}

function Receitas() {
  const [receitas, setReceitas] = useState([])
  const [receitasFiltradas, setReceitasFiltradas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [busca, setBusca] = useState('')

  useEffect(() => {
    async function carregarReceitas() {
      try {
        setCarregando(true)

        const dados = await getMeals()

        const dadosTraduzidos = dados.map((receita) => ({
          ...receita,
          title: traduzirTitulo(receita.title),
          category: traduzirCategoria(receita.category)
        }))

        setReceitas(dadosTraduzidos)
        setReceitasFiltradas(dadosTraduzidos)
      } catch (err) {
        setErro('Erro ao carregar receitas')
      } finally {
        setCarregando(false)
      }
    }

    carregarReceitas()
  }, [])

  useEffect(() => {
    const filtradas = receitas.filter((receita) =>
      receita.title.toLowerCase().includes(busca.toLowerCase())
    )

    setReceitasFiltradas(filtradas)
  }, [busca, receitas])

  if (carregando) {
    return <Carregando />
  }

  if (erro) {
    return <h2>{erro}</h2>
  }

  return (
    <div className='container'>
      <h2>Lista de Receitas</h2>

      <BarraPesquisa
        valor={busca}
        aoAlterar={setBusca}
      />

      <div className='grid'>
        {receitasFiltradas.map((receita) => (
          <CartaoReceita
            key={receita.id}
            receita={receita}
          />
        ))}
      </div>
    </div>
  )
}

export default Receitas