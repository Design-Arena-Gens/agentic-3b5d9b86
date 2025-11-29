"use client";

import { motion } from "framer-motion";
import { Gauge, Zap, Brain, Save } from "lucide-react";

interface ModOptionsPanelProps {
  damageMultiplier: number;
  setDamageMultiplier: (value: number) => void;
  movementSpeed: "standard" | "fast" | "very-fast";
  setMovementSpeed: (value: "standard" | "fast" | "very-fast") => void;
  aiEnabled: boolean;
  setAiEnabled: (value: boolean) => void;
}

export default function ModOptionsPanel({
  damageMultiplier,
  setDamageMultiplier,
  movementSpeed,
  setMovementSpeed,
  aiEnabled,
  setAiEnabled,
}: ModOptionsPanelProps) {
  const handleSave = () => {
    const settings = {
      damageMultiplier,
      movementSpeed,
      aiEnabled,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem("smartTeammatesSettings", JSON.stringify(settings));
    alert("Settings saved successfully!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0, marginTop: 0 }}
      animate={{ opacity: 1, height: "auto", marginTop: 32 }}
      exit={{ opacity: 0, height: 0, marginTop: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="bg-slate-800/80 backdrop-blur-xl rounded-xl border border-cyan-500/30 shadow-2xl overflow-hidden"
    >
      <div className="p-8">
        <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <Gauge className="w-8 h-8 text-cyan-400" />
          Mod Configuration
        </h2>

        {/* Damage Multiplier */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <label className="text-xl font-semibold flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              Damage Multiplier
            </label>
            <span className="text-2xl font-bold text-cyan-400">{damageMultiplier.toFixed(1)}x</span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            step="0.5"
            value={damageMultiplier}
            onChange={(e) => setDamageMultiplier(parseFloat(e.target.value))}
            className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-sm text-gray-400 mt-2">
            <span>1x (Default)</span>
            <span>2.5x</span>
            <span>5x (Maximum)</span>
          </div>
          <div className="mt-4 bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <p className="text-sm text-gray-300">
              <strong>Effect:</strong> Bot attacks deal{" "}
              <span className="text-yellow-400 font-bold">{damageMultiplier}x</span> damage compared to standard output.
            </p>
          </div>
        </div>

        {/* Movement Speed */}
        <div className="mb-8">
          <label className="text-xl font-semibold flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-green-400" />
            Movement Speed
          </label>
          <div className="grid grid-cols-3 gap-4">
            {(["standard", "fast", "very-fast"] as const).map((speed) => (
              <button
                key={speed}
                onClick={() => setMovementSpeed(speed)}
                className={`py-4 px-6 rounded-lg font-semibold transition-all duration-300 ${
                  movementSpeed === speed
                    ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg scale-105"
                    : "bg-slate-700 text-gray-300 hover:bg-slate-600"
                }`}
              >
                {speed === "standard" && "Standard"}
                {speed === "fast" && "Fast"}
                {speed === "very-fast" && "Very Fast"}
              </button>
            ))}
          </div>
          <div className="mt-4 bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <p className="text-sm text-gray-300">
              <strong>Current Speed:</strong>{" "}
              <span className="text-green-400 font-bold">
                {movementSpeed === "standard" && "100% (Default)"}
                {movementSpeed === "fast" && "150% (+50%)"}
                {movementSpeed === "very-fast" && "200% (+100%)"}
              </span>
            </p>
          </div>
        </div>

        {/* AI Toggle */}
        <div className="mb-8">
          <label className="text-xl font-semibold flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-purple-400" />
            Advanced AI Logic
          </label>
          <button
            onClick={() => setAiEnabled(!aiEnabled)}
            className={`w-full py-4 px-6 rounded-lg font-semibold transition-all duration-300 ${
              aiEnabled
                ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg"
                : "bg-slate-700 text-gray-300 hover:bg-slate-600"
            }`}
          >
            {aiEnabled ? "✓ Enabled (Recommended)" : "✗ Disabled"}
          </button>
          <div className="mt-4 bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <p className="text-sm text-gray-300">
              When enabled, bots use advanced AI for navigation, target prioritization, cover fire, ability management, and team coordination.
            </p>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-3 group"
        >
          <Save className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
          Save Configuration
        </button>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          background: linear-gradient(135deg, #06b6d4, #8b5cf6);
          cursor: pointer;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.5);
        }

        .slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
          background: linear-gradient(135deg, #06b6d4, #8b5cf6);
          cursor: pointer;
          border-radius: 50%;
          border: none;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.5);
        }
      `}</style>
    </motion.div>
  );
}
