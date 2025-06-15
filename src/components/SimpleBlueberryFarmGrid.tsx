
import React, { useState } from "react";

// Helpers for coordinates and initial state
const COLS = 6;
const ROWS = 4;
const colLabels = ["A", "B", "C", "D", "E", "F"];
const rowLabels = [1, 2, 3, 4];

type PlantType = "titan" | "biloxi" | "empty";
type Tool = "titan" | "biloxi" | "irrigation" | "remove";

interface FarmCell {
  type: PlantType;
  hasIrrigation: boolean;
}

type FarmState = Record<string, FarmCell>;

function getInitialFarmState(): FarmState {
  const state: FarmState = {};
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS; r++) {
      const key = `${colLabels[c]}${rowLabels[r]}`;
      state[key] = { type: "empty", hasIrrigation: false };
    }
  }
  return state;
}

const toolEmojis = {
  titan: "🫐 Titan",
  biloxi: "🔵 Biloxi",
  irrigation: "💧 Irrigation",
  remove: "🗑️ Remove",
};

const SimpleBlueberryFarmGrid: React.FC = () => {
  const [farmState, setFarmState] = useState<FarmState>(getInitialFarmState());
  const [selectedTool, setSelectedTool] = useState<Tool>("titan");

  // Counting stats
  let titanCount = 0, biloxiCount = 0, irrigationCount = 0;
  Object.values(farmState).forEach((cell) => {
    if (cell.type === "titan") titanCount++;
    if (cell.type === "biloxi") biloxiCount++;
    if (cell.hasIrrigation) irrigationCount++;
  });

  const handleCellClick = (coord: string) => {
    setFarmState((prev) => {
      const cell = prev[coord];
      if (!cell) return prev;

      let updated: FarmCell = { ...cell };

      if (selectedTool === "remove") {
        updated = { type: "empty", hasIrrigation: false };
      } else if (selectedTool === "titan" || selectedTool === "biloxi") {
        updated.type = selectedTool;
      } else if (selectedTool === "irrigation") {
        updated.hasIrrigation = !updated.hasIrrigation;
      }
      return { ...prev, [coord]: updated };
    });
  };

  return (
    <div>
      {/* Toolbar */}
      <div className="toolbar flex gap-2 mb-4">
        {(["titan", "biloxi", "irrigation", "remove"] as Tool[]).map((tool) => (
          <button
            key={tool}
            className={`px-2 py-1 rounded shadow text-lg font-bold border 
              ${selectedTool === tool ? "bg-blue-200 border-blue-500" : "bg-white border-gray-300"} 
              hover:bg-yellow-100 transition`}
            onClick={() => setSelectedTool(tool)}
            aria-label={toolEmojis[tool]}
          >
            {toolEmojis[tool]}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="stats flex gap-6 mb-3 text-sm font-semibold text-gray-700">
        <span>
          Titan Plants: <span className="text-blue-700">{titanCount}</span>
        </span>
        <span>
          Biloxi Plants: <span className="text-purple-600">{biloxiCount}</span>
        </span>
        <span>
          Irrigation Points: <span className="text-blue-400">{irrigationCount}</span>
        </span>
      </div>

      {/* The grid */}
      <div
        className="grid-container"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${COLS}, 80px)`,
          gridTemplateRows: `repeat(${ROWS}, 80px)`,
          gap: "4px",
          background: "#f5f5dc",
          padding: 20,
          transform: "rotateX(15deg) rotateY(-15deg)",
          borderRadius: 12,
          boxShadow: "0 4px 32px #eab30822",
          width: COLS * 80 + 32,
          margin: "0 auto",
        }}
      >
        {colLabels.map((col, cIdx) =>
          rowLabels.map((row, rIdx) => {
            const coord = `${col}${row}`;
            const cell = farmState[coord];
            return (
              <div
                key={coord}
                className="grid-cell"
                data-coord={coord}
                tabIndex={0}
                onClick={() => handleCellClick(coord)}
                style={{
                  position: "relative",
                  background: "linear-gradient(135deg, #deb887, #cd853f)",
                  border: "2px solid #8b7355",
                  borderRadius: 4,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  transition: "transform 0.2s",
                  boxShadow: "0 1px 3px #e1c68d33",
                  outline: "none",
                }}
                onFocus={(e) => (e.currentTarget.style.boxShadow = "0 0 0 2px #facc15")}
                onBlur={(e) => (e.currentTarget.style.boxShadow = "0 1px 3px #e1c68d33")}
              >
                {/* Tile (soil emoji or base block can go here) */}
                <div className="tile soil-tile" style={{ fontSize: 24, userSelect: "none" }}>
                  🟫
                </div>
                {/* Plant */}
                {cell.type === "titan" && (
                  <div className="plant titan" style={{ fontSize: 32, position: "absolute" }}>🫐</div>
                )}
                {cell.type === "biloxi" && (
                  <div className="plant biloxi" style={{ fontSize: 28, position: "absolute", color: "#4f46e5" }}>🔵</div>
                )}
                {/* Irrigation */}
                {cell.hasIrrigation && (
                  <div className="irrigation" style={{
                    fontSize: 20,
                    position: "absolute",
                    right: 4,
                    bottom: 4,
                    opacity: 0.8,
                  }}>
                    💧
                  </div>
                )}
                {/* Coordinate */}
                <span className="coordinate"
                  style={{
                    position: "absolute",
                    bottom: 2,
                    left: 4,
                    fontSize: 10,
                    color: "#654321",
                    fontWeight: "bold",
                    background: "#fff7dbbb",
                    padding: "1px 3px",
                    borderRadius: 2,
                  }}>
                  {coord}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default SimpleBlueberryFarmGrid;
