import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import url from "../api/api";
import BackButton from "../components/BackButton";
import PokemonNav from "../components/PokemonNav";
import TeamButton from "../components/TeamButton";

function PokemonDetail() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const baseUrl = (url || "https://pokeapi.co/api/v2").replace(/\/+$/, "");

    setLoading(true);
    setError(null);

    fetch(`${baseUrl}/pokemon/${encodeURIComponent(name.toLowerCase())}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Pokémon introuvable (HTTP ${res.status})`);
        }
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        setPokemon(data);
      })
      .catch((err) => {
        if (!active) return;
        setError(err?.message || "Erreur de chargement.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [name]);

  if (loading) return <p>Chargement…</p>;
  if (error) {
    return (
      <div>
        <p role="alert">Erreur : {error}</p>  
        <BackButton />

      </div>
    );
  }

  const image =
    pokemon.sprites?.other?.["official-artwork"]?.front_default ||
    pokemon.sprites?.front_default;

  return (
    <section className="pokemon-detail">
      <p>#{String(pokemon.id).padStart(3, "0")}</p>
      <h1>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h1>
      {image && <img src={image} alt={pokemon.name} />}
      <div>
        <strong>Types :</strong>{" "}
        {pokemon.types.map((t) => t.type.name).join(", ")}
      </div>
      <div>
        <strong>Taille :</strong> {pokemon.height / 10} m |{" "}
        <strong>Poids :</strong> {pokemon.weight / 10} kg
      </div>
      <TeamButton pokemon={pokemon} />
      <PokemonNav currentId={pokemon.id} />
      <BackButton />

    </section>
  );
}

export default PokemonDetail;