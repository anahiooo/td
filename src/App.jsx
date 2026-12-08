import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import url from "./api/api.js";

function App() {
  const [count, setCount] = useState(0);
  console.log(url);
  return (
    <>
      <h1>Pokédex</h1>
    </>
  );
}

export default App;
