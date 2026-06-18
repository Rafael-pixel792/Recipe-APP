function BarraPesquisa({ valor, aoAlterar }) {
  return (
    <input
      type='text'
      placeholder='Buscar receita...'
      value={valor}
      onChange={(e) => aoAlterar(e.target.value)}
    />
  )
}

export default BarraPesquisa