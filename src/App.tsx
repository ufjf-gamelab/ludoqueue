import { useState } from "react";
import "./App.css";
import Game from "./Game";
import MainMenu from "./menus/MainMenu/MainMenu";

function App() {
  const [hasStarted, setHasStarted] = useState(false);

  if (hasStarted) {
    return <Game />;
  }

  return <MainMenu onPlay={() => setHasStarted(true)} />;
}

export default App;
