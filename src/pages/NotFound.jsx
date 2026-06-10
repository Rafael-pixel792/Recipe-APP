import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className='container'>
      <h2>404 - Página não encontrada</h2>

      <Link to='/'>Voltar</Link>
    </div>
  )
}

export default NotFound
