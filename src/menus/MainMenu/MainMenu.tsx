import { useState } from "react";
import backgroundVideo from "../../assets/menus/background_loop.mov";
import Credits from "../credits/Credits";
import phasesMenu from "../../datas/phasesMenu.json";
import "./MainMenu.css";
import SelectionMenu from "../SelectionMenu/SelectionMenu";
import type { PhasesMenuType } from "../../GameTypes";

function MainMenu() {
  const [showCredits, setShowCredits] = useState(false);
  const [showSelectionMenu, setShowSelectionMenu] = useState(false);
  const phaseCatalog = phasesMenu as unknown as PhasesMenuType;
  const onPlay = () => {
    setShowSelectionMenu(true);
  }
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

      {showSelectionMenu && <SelectionMenu  phasesMenu={phaseCatalog} onClose={() => setShowSelectionMenu(false)} />}

      {showCredits && <Credits onClose={() => setShowCredits(false)} />}
    </main>
  );
}

export default MainMenu;
