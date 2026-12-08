import { useState } from "react";
import PokemonList from "./components/PokemonList";
function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>Pokédex</h1>
      <PokemonList></PokemonList>
    </>
  );
}

export default App;
