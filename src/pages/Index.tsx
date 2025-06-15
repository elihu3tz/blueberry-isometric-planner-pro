import { MultiViewRenderer } from "../components/MultiViewRenderer";
import React, { useEffect, useState } from "react";

const Index = () => {
  const [layout, setLayout] = useState<any | null>(null);

  // Load farm layout JSON from /public or a known relative path
  useEffect(() => {
    fetch("/blueberry-farm-layout.json")
      .then((res) => res.json())
      .then(setLayout)
      .catch(() => setLayout(null));
  }, []);

  if (!layout) {
    return (
      <div className="flex items-center justify-center h-[80vh]">
        <div className="text-gray-500 text-lg">Loading greenhouse layout...</div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-yellow-50 to-green-100 flex flex-col items-center">
      <h2 className="text-2xl font-bold mt-6 mb-4 text-gray-800">Blueberry Greenhouse Multi-View Renderer</h2>
      <div className="text-gray-700 mb-2 text-sm">Camera: isometric · top · front · side &nbsp; | &nbsp; Grid: 13×10</div>
      <MultiViewRenderer view="isometric" layout={layout} />
    </div>
  );
};

export default Index;
