
import React from "react";
import SimpleBlueberryFarmGrid from "../components/SimpleBlueberryFarmGrid";

const Index = () => {
  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-yellow-50 to-green-100 flex flex-col items-center">
      <h2 className="text-2xl font-bold mt-6 mb-4 text-gray-800">
        Simple Blueberry Farm Planner
      </h2>
      <div className="mb-2 text-gray-800 text-sm">
        Try out farm planning with plants and irrigation – click the tool then click a cell!
      </div>
      <SimpleBlueberryFarmGrid />
    </div>
  );
};

export default Index;
