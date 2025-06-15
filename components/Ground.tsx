
import React from "react";

type GroundProps = {
  tileType: "soil" | "gravel" | "concrete" | "grass";
  coordinate: string; // E.g. A1, B2, etc.
  isSelected?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
};

const tileColors = {
  soil: "#deb887",
  gravel: "#c0c0c0",
  concrete: "#d4d4d4",
  grass: "#7ec850",
};

const Ground: React.FC<GroundProps> = ({
  tileType,
  coordinate,
  isSelected,
  onClick,
  children,
}) => (
  <div
    onClick={onClick}
    style={{
      position: "relative",
      background: `linear-gradient(135deg, ${tileColors[tileType]}, #cd853f)`,
      border: isSelected ? "2px solid #facc15" : "2px solid #8b7355",
      borderRadius: 4,
      width: "100%",
      height: "100%",
      cursor: onClick ? "pointer" : undefined,
      transition: "border 0.2s",
      boxShadow: "0 1px 3px #e1c68d33",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      outline: "none",
    }}
    tabIndex={0}
    className="ground-tile"
  >
    {children}
    {/* Coordinate label (small text at bottom-left) */}
    <span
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
        pointerEvents: "none",
      }}
    >
      {coordinate}
    </span>
  </div>
);

export default Ground;
