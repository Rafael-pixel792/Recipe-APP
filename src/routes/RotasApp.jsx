import { Routes, Route } from 'react-router-dom'

import Inicio from '../pages/Inicio'
import Receitas from '../pages/Receitas'
import DetalhesReceita from '../pages/DetalhesReceita'
import NaoEncontrado from '../pages/NaoEncontrado'

function RotasApp() {
  return (
    <Routes>
      <Route path='/' element={<Inicio />} />
      <Route path='/receitas' element={<Receitas />} />
      <Route path='/receita/:id' element={<DetalhesReceita />} />
      <Route path='*' element={<NaoEncontrado />} />
    </Routes>
  )
}

export default RotasApp