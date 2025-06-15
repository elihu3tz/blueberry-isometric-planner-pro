
import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import GroundTile from "./Greenhouse/GroundTile";
import PathTile from "./Greenhouse/PathTile";
import PlantPot from "./Greenhouse/PlantPot";
import BlueberryPlant from "./Greenhouse/BlueberryPlant";
import DripTube from "./Greenhouse/DripTube";
import SensorLabel from "./Greenhouse/SensorLabel";
import IrrigationControl from "./Greenhouse/IrrigationControl";
import PlantLabel from "./Greenhouse/PlantLabel";
import GridOverlay from "./Greenhouse/GridOverlay";
import GreenhouseFrame from "./Greenhouse/GreenhouseFrame";
import GreenhouseDoor from "./Greenhouse/GreenhouseDoor";

// מבנה ויזואלי - חממה קטנה לדוגמה
const GreenhouseDemo: React.FC = () => (
  <div className="w-full h-[600px] bg-green-50 rounded shadow relative">
    <Canvas camera={{ position: [7, 8, 12], fov: 38 }}>
      {/* תאורה כללית */}
      <ambientLight intensity={0.66} />
      <directionalLight position={[8, 10, 6]} intensity={1.15} castShadow />
      {/* שלד חממה */}
      <GreenhouseFrame length={6} width={4} height={2.5} arches={4} color={0x2d4253} barThickness={0.11} />
      {/* דלת חממה בקצה */}
      <GreenhouseDoor open={true} width={0.92} height={2.0} color={0xdedede} />
      {/* רצפת אדמה / שביל */}
      {/* שביל אורך */}
      {[0, 1, 2, 3].map((z) => (
        <PathTile
          key={`path-${z}`}
          x={1}
          z={z - 1.5}
          textureUrl="/textures/path_tile.png"
          size={1.1}
          height={0.13}
        />
      ))}
      {/* אריחי אדמה לשורת צמחים */}
      {[0, 1, 2].map((i) => (
        <GroundTile
          key={`soil-${i}`}
          x={2 + i}
          z={0}
          tileType="soil"
          size={1.1}
          height={0.13}
        />
      ))}
      {/* עציצים ושיחים */}
      {[0, 1, 2].map((i) => (
        <group key={`pot-group-${i}`}>
          <PlantPot x={2 + i} z={0} potRadius={0.37} potHeight={0.41} />
          <BlueberryPlant x={2 + i} z={0} size={1.06} />
          <PlantLabel x={2 + i} z={0} variety={i === 1 ? "Biloxi" : "Titan"} />
        </group>
      ))}
      {/* טפטפת אורך */}
      <DripTube x={3} z={0} type="tube" length={3.2} />
      {/* טפטפת לכל שיח */}
      {[0, 1, 2].map((i) => (
        <DripTube x={2 + i} z={0.6} type="dripper" showDrop key={`drip-${i}`} />
      ))}
      {/* חיישן לחלוח ותג */}
      <SensorLabel x={4} z={-0.7} label="Moisture" value="78%" color={0x3498db} />
      {/* בקר השקיה */}
      <IrrigationControl x={5} z={1.2} status="on" />
      {/* רשת עזר */}
      <GridOverlay rows={4} cols={6} spacing={1} visible opacity={0.24} color={0x777777} />
      {/* שליטה במצלמה */}
      <OrbitControls makeDefault target={[3, 0.8, 0]} />
    </Canvas>
    {/* כיתוב תיאור דמו */}
    <div className="absolute left-0 bottom-0 bg-white/70 text-gray-700 px-4 py-2 rounded-t text-xs shadow-sm border w-full">
      דמו: מבנה חממה מודולרי עם שלד, שבילים, עציצים, שיחים, טפטפות, חיישן ובקר. ניתן להסתובב עם העכבר.
    </div>
  </div>
);

export default GreenhouseDemo;
