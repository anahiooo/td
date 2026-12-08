import { Link } from "react-router-dom";
import { useTeamStore, MAX_TEAM } from "../store/teamStore";
import BackButton from "../components/BackButton";
import { handlePointerMove, handlePointerLeave } from "../utils/tilt";

export default function TeamPage() {
  const team = useTeamStore((s) => s.team);
  const remove = useTeamStore((s) => s.remove);

  return (
    <div>
      <h1>My team ({team.length}/{MAX_TEAM})</h1>

      {team.length === 0 ? (
        <p className="team-empty">
          Your team is empty. Go to the poekemon list and add some pokemon to your team!
        </p>
      ) : (
        <div className="pokedex-grid">
          {team.map((pokemon) => (
            <div className="team-member" key={pokemon.id}>
              <Link
                className="pokemon-card"
                key={pokemon.id}
                to={`/pokemon/${pokemon.name.toLowerCase()}`}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
            >
                <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`} alt={pokemon.name} loading="lazy" />
                <p>{pokemon.number}</p>
                <h2>{pokemon.name}</h2>
            </Link>
              <button className="back-button" onClick={() => remove(pokemon.id)}>
                Take out of the team
              </button>
            </div>
          ))}
        </div>
      )}
      <BackButton />
    </div>
  );
}

