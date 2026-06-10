export const traduzirCategoria = (categoria) => {
  const categorias = {
    "Dessert": "Sobremesa",
    "Vegetarian": "Vegetariano",
    "Chicken": "Frango",
    "Beef": "Carne Bovina",
    "Side": "Acompanhamento",
    "Seafood": "Frutos do Mar",
    "Miscellaneous": "Variados",
    "Lamb": "Cordeiro",
    "Pork": "Porco",
    "Pasta": "Massa",
    "Starter": "Entrada",
    "Vegan": "Vegano",
    "Breakfast": "Café da Manhã",
    "Goat": "Cabra"
  };

  return categorias[categoria] || categoria;
};