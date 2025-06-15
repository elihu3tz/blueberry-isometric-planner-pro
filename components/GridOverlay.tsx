
import React from "react";

type GridOverlayProps = {
  gridRows: number;
  gridCols: number;
  colLabels: string[];
  rowLabels: (string | number)[];
  cellSize?: number;
  showCoordinates?: boolean;
  children?: React.ReactNode;
};

/**
 * Shows a grid overlay above the base tiles (for visual reference and alignment).
 */
const GridOverlay: React.FC<GridOverlayProps> = ({
  gridRows,
  gridCols,
  colLabels,
  rowLabels,
  cellSize = 80,
  showCoordinates = true,
  children,
}) => (
  <div
    className="absolute left-0 top-0 pointer-events-none"
    style={{
      width: gridCols * cellSize,
      height: gridRows * cellSize,
      zIndex: 2,
      pointerEvents: "none",
    }}
  >
    {/* Vertical grid lines */}
    {Array.from({ length: gridCols + 1 }).map((_, colIdx) => (
      <div
        key={`vline-${colIdx}`}
        style={{
          position: "absolute",
          left: colIdx * cellSize,
          top: 0,
          bottom: 0,
          borderRight: "1px dashed #bbb6",
          width: 0,
          height: "100%",
        }}
      />
    ))}
    {/* Horizontal grid lines */}
    {Array.from({ length: gridRows + 1 }).map((_, rowIdx) => (
      <div
        key={`hline-${rowIdx}`}
        style={{
          position: "absolute",
          top: rowIdx * cellSize,
          left: 0,
          right: 0,
          borderTop: "1px dashed #bbb6",
          height: 0,
          width: "100%",
        }}
      />
    ))}
    {/* Optionally coordinates at top/left */}
    {showCoordinates &&
      colLabels.map((col, i) => (
        <span
          key={`col-${col}`}
          style={{
            position: "absolute",
            left: i * cellSize + 4,
            top: 4,
            fontSize: 11,
            fontWeight: "bold",
            color: "#000b",
            pointerEvents: "none",
          }}
        >
          {col}
        </span>
      ))}
    {showCoordinates &&
      rowLabels.map((row, i) => (
        <span
          key={`row-${row}`}
          style={{
            position: "absolute",
            left: 4,
            top: i * cellSize + 4,
            fontSize: 11,
            fontWeight: "bold",
            color: "#000b",
            pointerEvents: "none",
          }}
        >
          {row}
        </span>
      ))}
    {/* Any overlays/components as children */}
    {children}
  </div>
);

export default GridOverlay;
