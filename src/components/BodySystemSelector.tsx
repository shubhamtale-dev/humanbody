import React from "react";
import { Layers } from "lucide-react";
import { SYSTEMS_DATA } from "../data/organsData";

interface BodySystemSelectorProps {
  selectedSystem: string | null;
  onSystemSelect: (systemId: string | null) => void;
  theme: "dark" | "light";
}

export const BodySystemSelector: React.FC<BodySystemSelectorProps> = ({
  selectedSystem,
  onSystemSelect,
  theme,
}) => {
  return (
    <div
      className={`p-4 rounded-2xl border transition-all duration-300 ${
        theme === "dark"
          ? "bg-slate-900/40 border-teal-500/10 text-white"
          : "bg-white/70 border-slate-200 text-slate-900"
      } backdrop-blur-md`}
    >
      <div className="flex items-center space-x-2 mb-4">
        <Layers className={`h-5 w-5 ${theme === "dark" ? "text-teal-400" : "text-blue-600"}`} />
        <h2 className="text-md font-bold tracking-wide uppercase font-mono">Body Systems</h2>
      </div>

      <p className={`text-xs mb-4 leading-relaxed font-sans ${
        theme === "dark" ? "text-gray-400" : "text-slate-500"
      }`}>
        Select a system below to isolate relevant organs. Unrelated anatomy will dim in the holographic display.
      </p>

      <div className="space-y-1.5 max-h-[380px] overflow-y-auto pr-1 no-scrollbar">
        {/* All Systems Button */}
        <button
          onClick={() => onSystemSelect(null)}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-left text-xs font-mono transition-all duration-300 ${
            selectedSystem === null
              ? theme === "dark"
                ? "bg-teal-500/10 border-teal-500/40 text-teal-300 shadow-[0_0_12px_rgba(20,184,166,0.15)] font-bold"
                : "bg-blue-50 border-blue-200 text-blue-700 font-bold"
              : theme === "dark"
              ? "bg-transparent border-gray-800/60 text-gray-400 hover:text-white hover:bg-gray-800/20"
              : "bg-transparent border-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-50"
          }`}
        >
          <span>🌐 Show All Systems</span>
          {selectedSystem === null && (
            <span className={`text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded ${
              theme === "dark" ? "bg-teal-500/20 text-teal-400" : "bg-blue-100 text-blue-600"
            }`}>
              Active
            </span>
          )}
        </button>

        {/* System List */}
        {SYSTEMS_DATA.map((sys) => {
          const isActive = selectedSystem === sys.id;
          return (
            <button
              key={sys.id}
              onClick={() => onSystemSelect(isActive ? null : sys.id)}
              className={`w-full flex flex-col items-start p-3 rounded-xl border text-left transition-all duration-300 ${
                isActive
                  ? theme === "dark"
                    ? "bg-slate-950 border-teal-500/50 text-white shadow-[0_0_15px_rgba(20,184,166,0.15)]"
                    : "bg-slate-50 border-blue-300 text-slate-900"
                  : theme === "dark"
                  ? "bg-transparent border-gray-800/40 text-gray-300 hover:bg-gray-800/30 hover:border-gray-700/50"
                  : "bg-transparent border-slate-100 text-slate-600 hover:bg-slate-50 hover:border-slate-200"
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1">
                <div className="flex items-center space-x-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: sys.color }}
                  />
                  <span className="text-xs font-bold font-mono tracking-wide">{sys.name}</span>
                </div>
                {isActive && (
                  <span
                    className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded font-mono"
                    style={{
                      backgroundColor: `${sys.color}22`,
                      color: sys.color,
                      border: `1px solid ${sys.color}44`,
                    }}
                  >
                    Isolated
                  </span>
                )}
              </div>
              <p className={`text-[10px] leading-relaxed font-sans ${
                isActive 
                  ? theme === "dark" ? "text-gray-300" : "text-slate-700"
                  : theme === "dark" ? "text-gray-500" : "text-slate-400"
              }`}>
                {sys.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
