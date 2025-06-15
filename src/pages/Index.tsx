import React from "react";
import SimpleBlueberryFarmGrid from "../components/SimpleBlueberryFarmGrid";
import GreenhouseDemo from "../../components/GreenhouseDemo";

const Index = () => {
  const [showDemo, setShowDemo] = React.useState(false);

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-yellow-50 to-green-100 flex flex-col items-center">
      <h2 className="text-2xl font-bold mt-6 mb-4 text-gray-800">
        ספריית מודולים – Greenhouse Components
      </h2>
      <div className="mb-2 text-gray-800 text-sm">
        אתה יכול לעבור בין שתי הדגמות:
      </div>
      <div className="flex gap-2 mb-5">
        <button
          className={`px-3 py-1 rounded font-semibold border shadow transition ${
            !showDemo ? "bg-blue-200 border-blue-500" : "bg-white border-gray-300"
          }`}
          onClick={() => setShowDemo(false)}
        >
          איזומטרי / תצוגת גינה שטוחה
        </button>
        <button
          className={`px-3 py-1 rounded font-semibold border shadow transition ${
            showDemo ? "bg-blue-200 border-blue-500" : "bg-white border-gray-300"
          }`}
          onClick={() => setShowDemo(true)}
        >
          תלת־ממד (GreenhouseDemo)
        </button>
      </div>
      {showDemo ? (
        <GreenhouseDemo />
      ) : (
        <>
          <div className="mb-1 text-gray-700 text-xs">כאן תוכל לתכנן שתילה ואביזרי השקיה – ניסוי!</div>
          <SimpleBlueberryFarmGrid />
        </>
      )}
    </div>
  );
};

export default Index;
