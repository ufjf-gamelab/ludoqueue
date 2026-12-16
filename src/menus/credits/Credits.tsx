import { useEffect } from "react";
import "./Credits.css";

type CreditsProps = {
  onClose: () => void;
};

export default function Credits({ onClose }: CreditsProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="CreditsOverlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="CreditsModal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="credits-title"
      >
        <h1 id="credits-title">Créditos</h1>

        <div className="CreditsSection">
          <h2>Desenvolvimento</h2>
          <p>Rebecca Barbosa Fiorilo da Rocha</p>
        </div>

        <div className="CreditsSection">
          <h2>Orientação</h2>
          <p>Prof. Igor de Oliveira Knop</p>
        </div>

        <div className="CreditsSection">
          <h2>Realização</h2>
          <p>Universidade Federal de Juiz de Fora</p>
          <p>Departamento de Ciência da Computação</p>
        </div>

        <div className="CreditsSection">
          <h2>Inspiração</h2>
          <p><a href="https://shapez.io" target="_blank" rel="noopener noreferrer">Shapez</a></p>
          <p><a href="https://factorio.com" target="_blank" rel="noopener noreferrer">Factorio</a></p>
        </div>

        <p className="CreditsVersion">v1.0.0</p>

        <button className="CreditsCloseButton" onClick={onClose}>
          Fechar
        </button>
      </section>
    </div>
  );
}
