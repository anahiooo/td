import { useState } from "react";
import PokemonList from "./components/PokemonList";
import './App.css'
import { Routes, Route } from "react-router-dom";
import PokemonDetail from "./pages/PokemonDetail";

function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Routes>
        <Route path="/" element={<PokemonList />} />
        <Route path="/pokemon" element={<PokemonList />} />
        <Route path="/pokemon/:name" element={<PokemonDetail />} />
      </Routes>
    </>
  );
}

export default App;
