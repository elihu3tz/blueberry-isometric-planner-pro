
import React from "react";

type PotProps = {
  plantId: string;
  plantType: "titan" | "biloxi";
  position: { x: number; z: number; screenX: number; screenY: number };
  soilType: string;
  moistureLevel: number;
  hasPlant: boolean;
  onClick?: (potId: string) => void;
};

const soilColor = {
  default: "#deb887",
  wet: "#a6845a",
  dry: "#cfc2a1",
};
const plantIcons = {
  titan: "🫐",
  biloxi: "🔵",
};

const Pot: React.FC<PotProps> = ({
  plantId,
  plantType,
  position,
  soilType,
  moistureLevel,
  hasPlant,
  onClick,
}) => {
  // Pick color by moisture (simple mapping for demo)
  let soil =
    moistureLevel > 70
      ? soilColor.wet
      : moistureLevel < 35
      ? soilColor.dry
      : soilColor.default;

  // Use inline SVG for an isometric pot shape
  return (
    <div
      title={
        hasPlant
          ? `Type: ${plantType}\nMoisture: ${moistureLevel}%`
          : "Empty Pot"
      }
      style={{
        position: "absolute",
        left: position.screenX,
        top: position.screenY,
        width: 64,
        height: 36,
        zIndex: 10,
        pointerEvents: "auto",
        cursor: onClick ? "pointer" : undefined,
      }}
      onClick={() => onClick && onClick(plantId)}
    >
      <svg width="64" height="36" viewBox="0 0 64 36">
        {/* Pot body (ellipse with isometric shading) */}
        <ellipse
          cx="32"
          cy="29"
          rx="31"
          ry="6"
          fill="#b59b7b"
          stroke="#9c8565"
          strokeWidth="2"
          opacity="0.95"
        />
        {/* Soil surface */}
        <ellipse
          cx="32"
          cy="14"
          rx="27"
          ry="9"
          fill={soil}
          stroke="#7a5c36"
          strokeWidth="2"
        />
        {/* Plant (as emoji) */}
        {hasPlant && (
          <text
            x="32"
            y="17"
            textAnchor="middle"
            dominantBaseline="middle"
            style={{ fontSize: 20 }}
          >
            {plantIcons[plantType]}
          </text>
        )}
      </svg>
      {/* Optional hover label */}
      <div
        style={{
          position: "absolute",
          left: "2px",
          bottom: "-18px",
          fontSize: 11,
          color: "#482c14",
          background: "#fff5",
          padding: "1px 4px",
          borderRadius: 3,
          whiteSpace: "nowrap",
          pointerEvents: "none",
          opacity: 0.85,
        }}
      >
        {hasPlant ? `${plantType} (${moistureLevel}%)` : undefined}
      </div>
    </div>
  );
};

export default Pot;
