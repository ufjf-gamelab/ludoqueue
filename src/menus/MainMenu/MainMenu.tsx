import { useState } from "react";
import backgroundVideo from "../../assets/menus/background_loop.mov";
import Credits from "../credits/Credits";
import "./MainMenu.css";

type MainMenuProps = {
  onPlay: () => void;
};

function MainMenu({ onPlay }: MainMenuProps) {
  const [showCredits, setShowCredits] = useState(false);

  return (
    <main className="MainMenu">
      <video
        className="MainMenuBackground"
        src={backgroundVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div className="MainMenuBackdrop" />

      <div className="MainMenuContent">
        <h1 className="MainMenuTitle">Ludoqueue</h1>
        <nav className="MainMenuButtons" aria-label="Menu principal">
          <button type="button" onClick={onPlay}>
            Jogar
          </button>
          <button type="button" onClick={() => setShowCredits(true)}>
            Créditos
          </button>
          <button type="button">Opções</button>
        </nav>
      </div>

      {showCredits && <Credits onClose={() => setShowCredits(false)} />}
    </main>
  );
}

export default MainMenu;