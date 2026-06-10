import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className='header'>
      <h1>Recipe App</h1>

      <nav>
        <NavLink
          to='/'
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Home
        </NavLink>

        <NavLink
          to='/recipes'
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Receitas
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
