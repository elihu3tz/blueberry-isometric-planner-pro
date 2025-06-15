import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrthographicCamera, PerspectiveCamera } from "@react-three/drei";
import useStore from "../store/useMultiViewStore";
import { Layer } from "./Layer";
import { textureMap } from "../textures/textureMap";
import { CameraSwitcher } from "./CameraSwitcher";

// Utility to convert tile (x, z) to 3D world positions for different camera modes
function getPosition(x: number, z: number, view: string) {
  // For now, a simple scale, adjust later if necessary for each camera.
  // Isometric/camera grid cell size: 2 units, grid origin at (0,0,0)
  const gridSize = 2.2;
  return [x * gridSize, 0, z * gridSize];
}

export type CameraView = "isometric" | "top" | "front" | "side";

interface MultiViewRendererProps {
  view: CameraView;
  layout: any;
}
export const MultiViewRenderer: React.FC<MultiViewRendererProps> = ({ view, layout }) => {
  // Load camera state from store (in case we want to allow switching inside the 3D canvas too)
  const { activeView } = useStore();

  // Width/height for orthographic
  const cols = layout?.metadata?.gridSize?.width || 13;
  const rows = layout?.metadata?.gridSize?.height || 10;
  const aspect = cols / rows;
  const width = cols * 2.2, height = rows * 2.2;

  // Camera setup based on activeView
  const cameraProps: any = (() => {
    switch (activeView) {
      case "isometric":
        return {
          type: "perspective",
          position: [30, 40, 30],
          fov: 45,
          near: 1,
          far: 200,
        };
      case "top":
        return {
          type: "orthographic",
          position: [cols, 40, rows/2],
          zoom: 25,
        };
      case "front":
        return {
          type: "orthographic",
          position: [cols/2, 25, rows*2],
          zoom: 25,
        };
      case "side":
        return {
          type: "orthographic",
          position: [cols*2, 25, rows/2],
          zoom: 25,
        };
      default:
        return {
          type: "orthographic",
          position: [cols, 25, rows],
          zoom: 25,
        };
    }
  })();

  return (
    <div className="w-full h-[64vw] min-h-[540px] max-h-[90vh] relative rounded-lg overflow-hidden bg-gray-50 border">
      <Canvas shadows dpr={[1, 2]} camera={{ position: cameraProps.position, fov: cameraProps.fov || 40 }}>
        {/* Render appropriate camera */}
        {cameraProps.type === "orthographic" ? (
          <OrthographicCamera
            makeDefault
            position={cameraProps.position}
            zoom={cameraProps.zoom}
            near={-100}
            far={100}
          />
        ) : (
          <PerspectiveCamera
            makeDefault
            position={cameraProps.position}
            fov={cameraProps.fov}
            near={cameraProps.near}
            far={cameraProps.far}
          />
        )}

        {/* Tile grid background */}
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 25, 20]} intensity={0.6} />
        <Suspense fallback={null}>
          {/* Render each "layer" */}
          <Layer name="tiles" layout={layout} view={activeView} textureMap={textureMap} />
          <Layer name="plants" layout={layout} view={activeView} textureMap={textureMap} />
          <Layer name="irrigation" layout={layout} view={activeView} textureMap={textureMap} />
          <Layer name="tags" layout={layout} view={activeView} textureMap={textureMap} />
        </Suspense>
        {/* TODO: Add interactive controls/renderers here */}
      </Canvas>
      <div className="absolute top-2 right-2 z-10">
        <CameraSwitcher />
      </div>
    </div>
  );
};
