import { NavLink } from 'react-router-dom'

function Cabecalho() {
  return (
    <header className='cabecalho'>
      <h1>Recipe App</h1>

      <nav>
        <NavLink
          to='/'
          className={({ isActive }) => (isActive ? 'active' : '')}
        >
          Início
        </NavLink>

        <NavLink
          to='/receitas'
          className={({ isActive }) => (isActive ? 'active' : '')}
        >
          Receitas
        </NavLink>
      </nav>
    </header>
  )
}

export default Cabecalho