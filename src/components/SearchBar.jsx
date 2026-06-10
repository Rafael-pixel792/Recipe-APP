function SearchBar({ value, onChange }) {
  return (
    <input
      type='text'
      placeholder='Buscar receita...'
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

export default SearchBar
