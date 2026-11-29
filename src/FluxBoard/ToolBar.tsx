import { useEffect } from "react";
import { FaTrashAlt } from "react-icons/fa";
import { useGame } from "../Provider";
import "./ToolBar.css";
import { TiCancel } from "react-icons/ti";
import type { GameStatus } from "../GameTypes";
import EntityPreview from "../entities/EntityPreview";
import { IoBackspaceOutline } from "react-icons/io5";

export type ToolCategory = "factory" | "transport";

const categoryTools: Record<
  ToolCategory,
  { status: GameStatus; label: string }[]
> = {
  factory: [
    { status: "source", label: "Criar source" },
    { status: "exchanger", label: "Criar fábrica" },
    { status: "recipe", label: "Criar receita" },
    { status: "consumer", label: "Criar consumidor" },
    { status: "stock", label: "Criar stock" },
  ],
  transport: [
    { status: "transport", label: "Criar transporte" },
    { status: "splitter", label: "Criar splitter" },
    { status: "merger", label: "Criar merger" },
  ],
};

export default function ToolBar({ category }: { category: ToolCategory }) {
  const { game, dispatch } = useGame()!;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "SELECT", "TEXTAREA"].includes(target.tagName))
      ) {
        return;
      }

      if (event.key === "Delete") {
        dispatch({ type: "set status", newStatus: "delete" });
        return;
      }

      if (event.key === "Backspace") {
        event.preventDefault();
        dispatch({ type: "set status", newStatus: "waiting" });
        return;
      }

      const toolIndex = Number(event.key) - 1;
      const tool = categoryTools[category][toolIndex];
      if (tool) dispatch({ type: "set status", newStatus: tool.status });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [category, dispatch]);

  return (
    <div className="tool-selector">
      <div className="tile-list">
        {categoryTools[category].map(({ status, label }, index) => (
          <button
            key={status}
            className={game.status === status ? "selected" : ""}
            onClick={() => dispatch({ type: "set status", newStatus: status })}
            aria-label={label}
            aria-keyshortcuts={String(index + 1)}
          >
            <span className="tool-tooltip" role="tooltip">
              {label} ({index + 1})
            </span>
            <span className="tool-shortcut" aria-hidden="true">
              {index + 1}
            </span>
            <span className="tool-sprite-preview" data-status={status}>
              <EntityPreview status={status} checkEditorInfo={false} />
            </span>
          </button>
        ))}
        <button
          className={
            game.status === "delete" ? "selected delete-tool" : "delete-tool"
          }
          onClick={() => dispatch({ type: "set status", newStatus: "delete" })}
          aria-label="Ativar modo de exclusão"
          aria-keyshortcuts="Delete"
        >
          <span className="tool-tooltip" role="tooltip">
            Ativar modo de exclusão (Del)
          </span>
          <span className="tool-shortcut" aria-hidden="true">
            Del
          </span>
          <FaTrashAlt size="20px" />
        </button>
        <button
          onClick={() => dispatch({ type: "set status", newStatus: "waiting" })}
          aria-label="Sair do modo de criação"
          aria-keyshortcuts="Backspace"
        >
          <span className="tool-tooltip" role="tooltip">
            Sair do modo de criação (Backspace)
          </span>
          <span className="tool-shortcut tool-shortcut-icon" aria-hidden="true">
            <IoBackspaceOutline size="14px" />
          </span>
          <TiCancel size="20px" />
        </button>
      </div>
    </div>
  );
}
