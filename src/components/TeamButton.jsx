import { useTeamStore, MAX_TEAM } from "../store/teamStore";

export default function TeamButton({ pokemon }) {
  const team = useTeamStore((s) => s.team);
  const add = useTeamStore((s) => s.add);
  const remove = useTeamStore((s) => s.remove);

  const inTeam = team.some((p) => p.id === pokemon.id);
  const full = team.length >= MAX_TEAM;

  if (inTeam) {
    return (
      <button className="back-button" onClick={() => remove(pokemon.id)}>
        Take him out of the team
      </button>
    );
  }

  return (
    <button
      className={`back-button ${full ? "is-disabled" : ""}`}
      disabled={full}
      onClick={() => add(pokemon)}
    >
      {full ? "Team full" : "Add to team"}
    </button>
  );
}