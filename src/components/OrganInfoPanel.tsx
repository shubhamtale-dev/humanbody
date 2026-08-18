import { useState } from "react";
import { X, Activity, Info, MapPin } from "lucide-react";
import type { Organ } from "../data/organsData";

interface OrganInfoPanelProps {
  organ: Organ | null;
  onClose: () => void;
  theme: "dark" | "light";
}

export const OrganInfoPanel: React.FC<OrganInfoPanelProps> = ({
  organ,
  onClose,
  theme,
}) => {
  const [showFullDetails, setShowFullDetails] = useState(false);

  if (!organ) return null;

  return (
    <div
      className={`fixed right-4 bottom-4 md:top-20 md:bottom-auto w-[calc(100vw-2rem)] md:w-96 max-h-[80vh] md:max-h-[calc(100vh-6rem)] overflow-y-auto z-40 rounded-2xl border shadow-2xl transition-all duration-500 transform translate-x-0 slide-in-from-right no-scrollbar ${
        theme === "dark"
          ? "bg-slate-950/80 border-teal-500/25 text-white shadow-teal-500/5 backdrop-blur-xl"
          : "bg-white/90 border-slate-200 text-slate-900 shadow-slate-200/50 backdrop-blur-xl"
      }`}
    >
      {/* Header */}
      <div className={`p-4 border-b flex items-center justify-between sticky top-0 backdrop-blur-md z-10 ${
        theme === "dark" ? "border-teal-500/20 bg-slate-950/40" : "border-slate-100 bg-white/40"
      }`}>
        <div className="flex items-center space-x-2.5">
          <div
            className="w-3.5 h-3.5 rounded-full animate-ping"
            style={{ backgroundColor: organ.emissiveColor }}
          />
          <div>
            <h1 className="text-xl font-bold tracking-wide uppercase font-mono">{organ.name}</h1>
            <span className={`text-[10px] font-bold font-mono tracking-widest uppercase ${
              theme === "dark" ? "text-teal-400" : "text-blue-600"
            }`}>
              {organ.system}
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className={`p-1.5 rounded-lg border transition-colors ${
            theme === "dark"
              ? "border-gray-800 text-gray-400 hover:text-white hover:bg-gray-800"
              : "border-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-50"
          }`}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="p-5 space-y-4">
        {/* Core Description */}
        <div>
          <h2 className={`text-xs font-bold font-mono uppercase tracking-wider mb-1.5 flex items-center gap-1 ${
            theme === "dark" ? "text-teal-500/80" : "text-blue-600"
          }`}>
            <Info className="w-3.5 h-3.5" /> What does it do?
          </h2>
          <p className={`text-sm leading-relaxed ${
            theme === "dark" ? "text-gray-300" : "text-slate-600"
          }`}>
            {organ.description}
          </p>
        </div>

        {/* Anatomical Location */}
        <div className={`p-3.5 rounded-xl border ${
          theme === "dark" ? "bg-slate-900/40 border-gray-800" : "bg-slate-50 border-slate-100"
        }`}>
          <h2 className="text-xs font-bold font-mono uppercase tracking-wider mb-1 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-rose-500" /> Location
          </h2>
          <p className={`text-xs leading-relaxed ${
            theme === "dark" ? "text-gray-300" : "text-slate-600"
          }`}>
            {organ.location}
          </p>
        </div>

        {/* Main Functions list */}
        <div>
          <h2 className={`text-xs font-bold font-mono uppercase tracking-wider mb-2 flex items-center gap-1 ${
            theme === "dark" ? "text-teal-500/80" : "text-blue-600"
          }`}>
            <Activity className="w-3.5 h-3.5" /> Main Functions
          </h2>
          <ul className="space-y-1.5 pl-1">
            {organ.mainFunctions.map((func, idx) => (
              <li key={idx} className="flex items-start text-xs leading-relaxed">
                <span className={`mr-2 font-mono font-bold ${
                  theme === "dark" ? "text-teal-400" : "text-blue-600"
                }`}>
                  0{idx + 1}.
                </span>
                <span className={theme === "dark" ? "text-gray-300" : "text-slate-600"}>
                  {func}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interesting Fact */}
        <div className={`p-4 rounded-xl border ${
          theme === "dark"
            ? "bg-teal-500/5 border-teal-500/20 text-teal-300"
            : "bg-blue-50/50 border-blue-100 text-blue-800"
        }`}>
          <h2 className="text-xs font-bold font-mono uppercase tracking-wider mb-1.5 flex items-center gap-1">
            💡 Did You Know?
          </h2>
          <p className="text-xs leading-relaxed">
            {organ.fact}
          </p>
        </div>

        {/* Expanded Learn More Toggle */}
        <div className="pt-2 border-t border-gray-800/40">
          <button
            onClick={() => setShowFullDetails(!showFullDetails)}
            className={`w-full py-2.5 px-4 rounded-xl border text-xs font-mono font-bold tracking-wide uppercase transition-all duration-300 ${
              showFullDetails
                ? theme === "dark"
                  ? "bg-slate-900 border-teal-500/30 text-teal-400"
                  : "bg-slate-100 border-slate-300 text-slate-800"
                : theme === "dark"
                ? "bg-teal-500/10 border-teal-500/20 text-teal-400 hover:bg-teal-500/25"
                : "bg-blue-50 border-blue-200 text-blue-600 hover:bg-blue-100"
            }`}
          >
            {showFullDetails ? "Hide Deep Dive" : "Learn More (Deep Dive)"}
          </button>

          {showFullDetails && (
            <div className={`mt-3 p-3 rounded-xl border animate-in fade-in duration-300 text-xs leading-relaxed ${
              theme === "dark"
                ? "bg-slate-950/80 border-teal-500/15 text-gray-300"
                : "bg-slate-50 border-slate-200 text-slate-600"
            }`}>
              {organ.learnMore}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
