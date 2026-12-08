import { Link } from "react-router-dom";
import { useTeamStore, MAX_TEAM } from "../store/teamStore";

export default function TeamLink() {
  const count = useTeamStore((s) => s.team.length);

  return (
    <header className="app-header">
      <Link className="back-button" to="/team">
        My team ({count}/{MAX_TEAM})
      </Link>
    </header>
  );
}