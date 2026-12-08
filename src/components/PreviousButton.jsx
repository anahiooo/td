import { useNavigate } from "react-router-dom";

function PreviousButton(id) {
    const navigate = useNavigate();

    const prevId = pokemon.id > 1 ? pokemon.id - 1 : null;

    return (
        <button className="back-button" onClick={() => navigate(`/pokemon/${prevId}`)} disabled={!prevId}>
             Previous
        </button>
    );
}

export default PreviousButton

