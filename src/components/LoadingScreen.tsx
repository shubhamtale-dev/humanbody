import React, { useEffect, useState } from "react";
import { Dna, Cpu } from "lucide-react";

interface LoadingScreenProps {
  theme: "dark" | "light";
  onComplete?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ theme, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Initializing neural sync...");

  const statusMessages = [
    "Connecting to Bio-Telemetry link...",
    "Reconstructing skeleton lattice...",
    "Compiling organ shader coordinates...",
    "Calibrating circulatory routes...",
    "Buffering 3D anatomical meshes...",
    "Syncing with bio-data structures...",
    "Ready for user interaction."
  ];

  useEffect(() => {
    const duration = 2800; // 2.8 seconds total
    const intervalTime = 50;
    const steps = duration / intervalTime;
    let stepCount = 0;

    const timer = setInterval(() => {
      stepCount++;
      const currentProgress = Math.min(Math.round((stepCount / steps) * 100), 100);
      setProgress(currentProgress);

      // Select matching text message based on progress
      const msgIndex = Math.min(
        Math.floor((currentProgress / 100) * statusMessages.length),
        statusMessages.length - 1
      );
      setStatusText(statusMessages[msgIndex]);

      if (stepCount >= steps) {
        clearInterval(timer);
        if (onComplete) {
          setTimeout(onComplete, 400); // Small extra buffer for visual exit
        }
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-all duration-700 ${
        theme === "dark"
          ? "bg-slate-950 text-white"
          : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* Cyber Grid background */}
      <div className={`absolute inset-0 pointer-events-none opacity-40 ${
        theme === "dark" ? "cyber-grid" : "cyber-grid-light"
      }`} />

      {/* Main Core Loader */}
      <div className="relative z-10 flex flex-col items-center max-w-sm px-6 text-center">
        {/* Glowing Spinner container */}
        <div className="relative mb-6">
          <div className={`w-20 h-20 rounded-full border-2 border-t-transparent animate-spin ${
            theme === "dark" ? "border-teal-500" : "border-blue-600"
          }`} />
          <div className="absolute inset-0 flex items-center justify-center">
            <Dna className={`h-8 w-8 animate-pulse ${
              theme === "dark" ? "text-teal-400" : "text-blue-600"
            }`} />
          </div>
        </div>

        {/* Progress text */}
        <h2 className="text-2xl font-bold tracking-widest font-mono mb-2">
          {progress}%
        </h2>

        {/* Progress bar */}
        <div className={`w-64 h-1.5 rounded-full overflow-hidden mb-4 border ${
          theme === "dark" ? "bg-slate-900 border-teal-500/20" : "bg-slate-200 border-slate-300"
        }`}>
          <div
            className={`h-full rounded-full transition-all duration-75 ${
              theme === "dark"
                ? "bg-gradient-to-r from-teal-500 to-cyan-400 shadow-[0_0_10px_rgba(20,184,166,0.5)]"
                : "bg-gradient-to-r from-blue-600 to-indigo-600"
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Scientific micro-messages */}
        <div className="h-6 flex items-center justify-center">
          <span className={`text-[10px] font-mono tracking-widest uppercase transition-all duration-300 ${
            theme === "dark" ? "text-teal-500" : "text-blue-500"
          }`}>
            {statusText}
          </span>
        </div>

        {/* Medical disclaimer note */}
        <div className={`mt-16 flex items-center space-x-2 border rounded-lg p-2.5 max-w-[280px] ${
          theme === "dark" 
            ? "bg-slate-900/40 border-gray-800 text-gray-500" 
            : "bg-slate-100 border-slate-200 text-slate-500"
        }`}>
          <Cpu className="h-4 w-4 flex-shrink-0" />
          <p className="text-[9px] font-sans text-left leading-normal">
            CORE LAB: Render engine uses hardware accelerated WebGL context. Ensure graphics drivers are updated.
          </p>
        </div>
      </div>
    </div>
  );
};
