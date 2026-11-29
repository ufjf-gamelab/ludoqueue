import { useRef, useEffect, useState } from "react";
import "./FluxBoard.css";
import { useGame } from "../Provider";
import type { GameStatus } from "../GameTypes";
import Tile from "../entities/Tile";
import EntityPreview from "../entities/EntityPreview";
import MovingGoodsLayer from "../MovingGoods/MovingGoodsLayer";

const placementStatuses = new Set<GameStatus>([
  "stock",
  "source",
  "consumer",
  "transport",
  "splitter",
  "merger",
  "exchanger",
]);

export default function FluxBoard() {
  const CELL_WIDTH = 75;
  const boardRef = useRef<HTMLDivElement>(null);
  const { game, dispatch } = useGame()!;

  const [numRows, setNumRows] = useState(8);
  const [numCols, setNumCols] = useState(8);
  const [hoveredCell, setHoveredCell] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const getCellAtPosition = (clientX: number, clientY: number) => {
    const board = boardRef.current;
    if (!board) return null;

    const rect = board.getBoundingClientRect();
    const styles = window.getComputedStyle(board);
    const x = Math.floor(
      (clientX -
        rect.left -
        board.clientLeft -
        parseFloat(styles.paddingLeft)) /
        CELL_WIDTH,
    );
    const y = Math.floor(
      (clientY -
        rect.top -
        board.clientTop -
        parseFloat(styles.paddingTop)) /
        CELL_WIDTH,
    );

    if (x < 0 || x >= numCols || y < 0 || y >= numRows) {
      return null;
    }

    return { x, y };
  };

  const updateHoveredCell = (clientX: number, clientY: number) => {
    setHoveredCell(getCellAtPosition(clientX, clientY));
  };

  useEffect(() => {
    const updateSize = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const BOARD_PADDING = 20;
      const availableWidth = rect.width - BOARD_PADDING;
      const availableHeight = rect.height - BOARD_PADDING;
      setNumCols(Math.max(1, Math.floor(availableWidth / CELL_WIDTH)));
      setNumRows(Math.max(1, Math.floor(availableHeight / CELL_WIDTH)));
    };

    updateSize();
    window.addEventListener("resize", updateSize);

    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div className="flux-board" ref={containerRef}>
      <div
        ref={boardRef}
        className="game-board"
        tabIndex={0}
        onMouseMove={(e) => updateHoveredCell(e.clientX, e.clientY)}
        onMouseLeave={() => setHoveredCell(null)}
        onClick={(e) => {
          const cell = getCellAtPosition(e.clientX, e.clientY);
          if (!cell) return;

          dispatch({
            type: "pointing",
            x: cell.x + game.offset.x,
            y: cell.y + game.offset.y,
          });
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") dispatch({ type: "move map right" });
          else if (e.key === "ArrowLeft") dispatch({ type: "move map left" });
          else if (e.key === "ArrowUp") dispatch({ type: "move map up" });
          else if (e.key === "ArrowDown") dispatch({ type: "move map down" });
          else if (e.key === "w") dispatch({ type: "move map up" });
          else if (e.key === "a") dispatch({ type: "move map left" });
          else if (e.key === "s") dispatch({ type: "move map down" });
          else if (e.key === "d") dispatch({ type: "move map right" });
          else if (e.key === "W") dispatch({ type: "move map up" });
          else if (e.key === "A") dispatch({ type: "move map left" });
          else if (e.key === "S") dispatch({ type: "move map down" });
          else if (e.key === "D") dispatch({ type: "move map right" });
        }}
        style={{
          gridTemplateColumns: `repeat(${numCols}, ${CELL_WIDTH}px)`,
          gridTemplateRows: `repeat(${numRows}, ${CELL_WIDTH}px)`,
          backgroundPosition: `${-game.offset.x * CELL_WIDTH}px ${-game.offset.y * CELL_WIDTH}px`,
        }}
      >
        {Array.from(game.entities.values()).map((entity) => {
          if (
            entity.x >= game.offset.x &&
            entity.x < game.offset.x + numCols &&
            entity.y >= game.offset.y &&
            entity.y < game.offset.y + numRows
          )
            return (
              <Tile
                key={entity.id}
                entity={entity}
                selected={entity.id === game.selected?.id}
                tileSize={CELL_WIDTH}
              />
            );
        })}
        {hoveredCell &&
          placementStatuses.has(game.status) &&
          !Array.from(game.entities.values()).some(
            (entity) =>
              entity.x === hoveredCell.x + game.offset.x &&
              entity.y === hoveredCell.y + game.offset.y,
          ) && (
            <div
              className="ghost-tile"
              style={{
                gridColumn: hoveredCell.x + 1,
                gridRow: hoveredCell.y + 1,
                width: `${CELL_WIDTH}px`,
                height: `${CELL_WIDTH}px`,
              }}
            >
              <EntityPreview status={game.status} checkEditorInfo={true} />
            </div>
          )}
        <MovingGoodsLayer
          numRows={numRows}
          numCols={numCols}
          size={CELL_WIDTH}
        />
        <div className="map-controls">
          <button
            className="up"
            onClick={() => dispatch({ type: "move map up" })}
          >
            ↑
          </button>
          <button
            className="left"
            onClick={() => dispatch({ type: "move map left" })}
          >
            ←
          </button>
          <button
            className="right"
            onClick={() => dispatch({ type: "move map right" })}
          >
            →
          </button>
          <button
            className="down"
            onClick={() => dispatch({ type: "move map down" })}
          >
            ↓
          </button>
          <button
          className="center"
          onClick={() => dispatch({ type: "reset map" })}
        >
            0
          </button>
        </div>
      </div>
    </div>
  );
}
