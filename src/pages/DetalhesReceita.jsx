import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Carregando from "../components/Carregando";
import { getMealById } from "../services/servicoReceitas";

const traduzirCategoria = (categoria) => {
  const categorias = {
    Dessert: "Sobremesa",
    Vegetarian: "Vegetariano",
    Chicken: "Frango",
    Beef: "Carne Bovina",
    Side: "Acompanhamento",
    Seafood: "Frutos do Mar",
    Miscellaneous: "Variados",
    Lamb: "Cordeiro",
    Pork: "Porco",
    Pasta: "Massa",
    Starter: "Entrada",
    Vegan: "Vegano",
    Breakfast: "Café da Manhã",
    Goat: "Cabra",
  };

  return categorias[categoria] || categoria;
};

async function traduzirTexto(texto) {
  if (!texto) return "";

  try {
    const res = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=pt&dt=t&q=${encodeURIComponent(
        texto
      )}`
    );

    const data = await res.json();

    return data[0].map((item) => item[0]).join("");
  } catch (err) {
    return texto;
  }
}

function DetalhesReceita() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function carregarReceita() {
      try {
        setLoading(true);

        const data = await getMealById(id);

        if (data) {
          const tituloPt = await traduzirTexto(data.title);
          const instrucoesPt = await traduzirTexto(data.instructions);

          setRecipe({
            ...data,
            title: tituloPt,
            category: traduzirCategoria(data.category),
            instructions: instrucoesPt,
          });
        } else {
          setError("Receita não encontrada");
        }
      } catch (err) {
        console.error(err);
        setError("Erro ao carregar detalhes da receita");
      } finally {
        setLoading(false);
      }
    }

    carregarReceita();
  }, [id]);

  if (loading) {
    return <Carregando />;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!recipe) {
    return <h2>Receita não encontrada</h2>;
  }

  return (
    <div
      className="container"
      style={{
        padding: "20px",
        fontFamily: "sans-serif",
      }}
    >
      <h2
        style={{
          textTransform: "capitalize",
          fontSize: "2rem",
          marginBottom: "15px",
        }}
      >
        {recipe.title}
      </h2>

      <img
        src={recipe.image}
        alt={recipe.title}
        width="300"
        style={{
          borderRadius: "12px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          marginBottom: "15px",
        }}
      />

      <p style={{ fontSize: "1.1rem" }}>
        <strong>Categoria:</strong> {recipe.category}
      </p>

      <div
        style={{
          marginTop: "20px",
          lineHeight: "1.6",
          maxWidth: "800px",
        }}
      >
        <strong
          style={{
            fontSize: "1.2rem",
            display: "block",
            marginBottom: "8px",
          }}
        >
          Modo de Preparo:
        </strong>

        <p
          style={{
            fontSize: "1.05rem",
            color: "#333",
            textAlign: "justify",
          }}
        >
          {recipe.instructions}
        </p>
      </div>
    </div>
  );
}

export default DetalhesReceita;