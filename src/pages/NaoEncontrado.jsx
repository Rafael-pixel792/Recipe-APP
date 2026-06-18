import { Link } from 'react-router-dom'

function NaoEncontrado() {
  return (
    <div className='container'>
      <h2>404 - Página não encontrada</h2>

      <Link to='/'>Voltar para o início</Link>
    </div>
  )
}

export default NaoEncontrado