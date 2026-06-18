import { Link } from 'react-router-dom'

function CartaoReceita({ receita }) {
  return (
    <div className='card'>
      <img src={receita.image} alt={receita.title} />

      <h3>{receita.title}</h3>

      <p>{receita.category}</p>

      <Link to={`/receita/${receita.id}`}>
        Ver detalhes
      </Link>
    </div>
  )
}

export default CartaoReceita