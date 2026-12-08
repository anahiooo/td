import { useState } from "react";
import PokemonList from "./components/PokemonList";
import './App.css'
import { Routes, Route } from "react-router-dom";
import PokemonDetail from "./pages/PokemonDetail";
import TeamPage from "./pages/TeamPage";
import TeamLink from "./components/TeamLink";

function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <TeamLink />
      <Routes>
        <Route path="/" element={<PokemonList />} />
        <Route path="/pokemon" element={<PokemonList />} />
        <Route path="/pokemon/:name" element={<PokemonDetail />} />
        <Route path="/team" element={<TeamPage />} />
      </Routes>
    </>
  );
}

export default App;
