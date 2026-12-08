import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const MAX_ID = 1025; // adapte si besoin

async function fetchName(id) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!res.ok) return null;
  const data = await res.json();
  return data.name;
}

export default function PokemonNav({ currentId }) {
  const id = Number(currentId);
  const [prev, setPrev] = useState(null);
  const [next, setNext] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setPrev(null);
    setNext(null);

    if (id > 1) {
      fetchName(id - 1).then((name) => !cancelled && setPrev(name));
    }
    if (id < MAX_ID) {
      fetchName(id + 1).then((name) => !cancelled && setNext(name));
    }

    return () => {
      cancelled = true;
    };
  }, [id]);

  const label = (name) => name.charAt(0).toUpperCase() + name.slice(1);

  return (
    <div className="pokemon-nav">
      {prev ? (
        <Link className="back-button" to={`/pokemon/${prev}`}>
          ← {label(prev)}
        </Link>
      ) : (
        <span className="back-button is-disabled">←</span>
      )}

      {next ? (
        <Link className="back-button" to={`/pokemon/${next}`}>
          {label(next)} →
        </Link>
      ) : (
        <span className="back-button is-disabled">→</span>
      )}
    </div>
  );
}