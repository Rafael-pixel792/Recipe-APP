import { Routes, Route } from 'react-router-dom'

import Home from '../pages/Home'
import Recipes from '../pages/Recipes'
import RecipeDetails from '../pages/RecipeDetails'
import NotFound from '../pages/NotFound'

function AppRoutes() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/recipes' element={<Recipes />} />
      <Route path='/recipe/:id' element={<RecipeDetails />} />
      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}

export default AppRoutes
