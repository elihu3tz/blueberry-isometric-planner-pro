
import React from "react";
import { useLoader } from "@react-three/fiber";
import * as THREE from "three";

function getWorldPosition(x: number, z: number) {
  // Arrange grid origin bottom-left, positive x right, z up
  const spacing = 2.2;
  return [x * spacing, 0, z * spacing];
}

interface LayerProps {
  name: string;
  layout: any;
  view: string;
  textureMap: Record<string, string>;
}
export const Layer: React.FC<LayerProps> = ({ name, layout, view, textureMap }) => {
  if (!layout?.components) return null;
  // Find relevant components for this layer
  let layerNames: string[] = [];
  if (name === "tiles") layerNames = ["tile", "path"];
  if (name === "plants") layerNames = ["plant"];
  if (name === "irrigation") layerNames = ["irrigation"];
  if (name === "tags") layerNames = ["label"];

  const components = layout.components.filter((c: any) =>
    layerNames.includes(c.category)
  );

  return (
    <>
      {components.map((comp: any, i: number) => {
        // Choose texture key based on comp.type/sprite
        let textureKey = (() => {
          if (comp.category === "tile") {
            return comp.type.includes("Soil") ? "tileSoil"
              : comp.type.includes("Path") ? "tilePath"
              : "tileSoil";
          }
          if (comp.category === "plant") {
            if (comp.type === "Biloxi Plant") return "plantBiloxi";
            return "plantBiloxi";
          }
          if (comp.category === "irrigation") {
            if (comp.type.includes("Pipe")) return "dripTube";
            if (comp.type === "Dripper Module") return "dripTube";
            return "dripTube";
          }
          if (comp.category === "label") {
            if (comp.type.includes("Biloxi")) return "tagBiloxi";
            if (comp.type.includes("Titan")) return "tagTitan";
            return "tagBiloxi";
          }
        })();

        const texPath = textureMap[textureKey!];
        const texture = useLoader(THREE.TextureLoader, texPath);

        // Get position for comp
        const [x, y, z] = getWorldPosition(comp.position.x, comp.position.z);

        // Determine visual size per layer
        let meshWidth = 2, meshHeight = 2;
        if (name === "plants") { meshWidth = 2.2; meshHeight = 2.8; }
        if (name === "irrigation") { meshWidth = 2.3; meshHeight = 0.5; }
        if (name === "tags") { meshWidth = 1.5; meshHeight = 0.5; }

        // Plant and tile slightly raised from background
        const objectY = name === "plants" ? 0.7 :
                        name === "irrigation" ? 1.25 :
                        name === "tags" ? 2.15 : 0.1;

        return (
          <mesh position={[x, objectY, z]} key={comp.id}>
            <planeGeometry args={[meshWidth, meshHeight]} />
            <meshBasicMaterial
              map={texture}
              transparent={true}
              toneMapped={false}
            />
          </mesh>
        );
      })}
    </>
  );
};
