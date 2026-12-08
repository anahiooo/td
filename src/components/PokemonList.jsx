import { useEffect, useState } from "react";
import { getPokemon } from "../api/api";
import { Link } from "react-router-dom";
import { handlePointerMove, handlePointerLeave } from "../utils/tilt";

function extractIdFromUrl(pokemonUrl, fallbackIndex) {
  const match = pokemonUrl?.match(/\/(\d+)\/?$/);
  return match ? Number(match[1]) : fallbackIndex + 1;
}

function PokemonList() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    getPokemon(151, 0)
      .then((data) => {
        if (!active) return;

        const formatted = (data.results ?? []).map((item, index) => {
          const id = extractIdFromUrl(item.url, index);
          const number = `#${String(id).padStart(3, "0")}`;
          const name = item.name.charAt(0).toUpperCase() + item.name.slice(1);
          const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

          return { id, number, name, image };
        });

        setPokemons(formatted);
      })
      .catch((err) => {
        if (!active) return;
        setError(err?.message || "Impossible to get Pokemon.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p>Chargement…</p>;
  }

  if (error) {
    return <p role="alert">Error : {error}</p>;
  }

  return (
    <div>
        <h1>Pokédex</h1>
        <div className="pokedex-grid">
            {pokemons.map((pokemon) => (
                <Link
                  className="pokemon-card"
                  key={pokemon.id}
                  to={`/pokemon/${pokemon.name.toLowerCase()}`}
                  onPointerMove={handlePointerMove}
                  onPointerLeave={handlePointerLeave}
                >
                  <img src={pokemon.image} alt={pokemon.name} loading="lazy" />
                  <p>{pokemon.number}</p>
                  <h2>{pokemon.name}</h2>
                </Link>
                
            ))}
        </div>

    </div>

  );
}

export default PokemonList;