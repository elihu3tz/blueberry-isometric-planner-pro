import React from "react";
import useStore from "../store/useMultiViewStore";
import type { CameraView } from "./MultiViewRenderer";

const cameraModes = [
  { label: "Isometric", value: "isometric" },
  { label: "Top", value: "top" },
  { label: "Front", value: "front" },
  { label: "Side", value: "side" },
];

export const CameraSwitcher = () => {
  const { activeView, setActiveView } = useStore();
  return (
    <div className="bg-white/80 px-2 py-1 rounded flex flex-row gap-2 shadow border border-gray-200">
      {cameraModes.map(({ label, value }) => (
        <button
          key={value}
          className={`text-xs px-2 py-1 rounded font-semibold ${activeView === value ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"}`}
          onClick={() => setActiveView(value as CameraView)}
        >
          {label}
        </button>
      ))}
    </div>
  );
};
