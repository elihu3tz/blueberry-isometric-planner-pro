import React, { useState } from "react";
import Ground from "../../components/Ground";
import GridOverlay from "../../components/GridOverlay";
import Pot from "../../components/Pot";

// Core grid constants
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

// For now, all tiles = "soil"
const cellTileType = (_: string) => "soil" as const;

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

      {/* The grid - now modular */}
      <div
        className="relative"
        style={{
          width: COLS * 80 + 32,
          margin: "0 auto",
          padding: 0,
        }}
      >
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
            position: "relative",
          }}
        >
          {colLabels.map((col, cIdx) =>
            rowLabels.map((row, rIdx) => {
              const coord = `${col}${row}`;
              const cell = farmState[coord];

              // Calculate isometric screen positions (placeholder logic)
              const screenX = cIdx * 80;
              const screenY = rIdx * 80;

              return (
                <Ground
                  key={coord}
                  tileType={cellTileType(coord)}
                  coordinate={coord}
                  onClick={() => handleCellClick(coord)}
                >
                  {/* Soil tile */}
                  <div className="tile soil-tile" style={{ fontSize: 24, userSelect: "none" }}>
                    🟫
                  </div>
                  {/* Render plant pot if there is a plant */}
                  {cell.type !== "empty" && (
                    <Pot
                      plantId={coord}
                      plantType={cell.type as "titan" | "biloxi"}
                      position={{
                        x: cIdx,
                        z: rIdx,
                        screenX: 8,
                        screenY: 8,
                      }}
                      soilType="soil"
                      moistureLevel={65}
                      hasPlant={cell.type === "titan" || cell.type === "biloxi"}
                      onClick={() => handleCellClick(coord)}
                    />
                  )}
                  {/* Irrigation */}
                  {cell.hasIrrigation && (
                    <div
                      className="irrigation"
                      style={{
                        fontSize: 20,
                        position: "absolute",
                        right: 4,
                        bottom: 18,
                        opacity: 0.8,
                      }}
                    >
                      💧
                    </div>
                  )}
                </Ground>
              );
            })
          )}
        </div>
        {/* Grid overlay (visual reference) */}
        <GridOverlay
          gridRows={ROWS}
          gridCols={COLS}
          colLabels={colLabels}
          rowLabels={rowLabels}
          cellSize={80}
          showCoordinates={true}
        />
      </div>
    </div>
  );
};

export default SimpleBlueberryFarmGrid;
