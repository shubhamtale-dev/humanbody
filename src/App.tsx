import { useState, useEffect, useRef } from "react";
import { Navigation } from "./components/Navigation";
import { LoadingScreen } from "./components/LoadingScreen";
import { SearchBar } from "./components/SearchBar";
import { BodySystemSelector } from "./components/BodySystemSelector";
import { OrganInfoPanel } from "./components/OrganInfoPanel";
import { HumanBody3D } from "./components/HumanBody3D";
import { QuizSection } from "./components/QuizSection";
import { ORGANS_DATA } from "./data/organsData";
import type { Organ } from "./data/organsData";
import {
  Rotate3d,
  Maximize2,
  Minimize2,
  RefreshCw,
  Eye,
  Info,
  ChevronRight,
  Shield,
  Activity,
  Compass,
  BookOpen
} from "lucide-react";

function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home"); // home, explore, quiz, about
  const [selectedOrganId, setSelectedOrganId] = useState<string | null>(null);
  const [selectedSystemId, setSelectedSystemId] = useState<string | null>(null);
  
  // Theme state: dark mode is default for sci-fi glow
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  
  // 3D Scene Controls
  const [cameraViewMode, setCameraViewMode] = useState<"front" | "back">("front");
  const [resetCameraTrigger, setResetCameraTrigger] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const explorerContainerRef = useRef<HTMLDivElement>(null);

  // Sync HTML root element class for Tailwind dark styling
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.style.backgroundColor = "#030712";
    } else {
      root.classList.remove("dark");
      root.style.backgroundColor = "#f8fafc";
    }
  }, [theme]);

  // Listen to standard fullscreen change events
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const handleOrganSelect = (organ: Organ | null) => {
    if (organ) {
      setSelectedOrganId(organ.id);
      setSelectedSystemId(null); // Clear active system filter
    } else {
      setSelectedOrganId(null);
    }
  };

  const handleSystemSelect = (systemId: string | null) => {
    setSelectedSystemId(systemId);
    setSelectedOrganId(null); // Clear selected organ focus
  };

  const toggleFullscreen = () => {
    if (!explorerContainerRef.current) return;

    if (!document.fullscreenElement) {
      explorerContainerRef.current.requestFullscreen().catch((err) => {
        console.error("Error attempting to enable fullscreen:", err);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const handleResetCamera = () => {
    setResetCameraTrigger((prev) => prev + 1);
    setCameraViewMode("front");
    setSelectedOrganId(null);
    setSelectedSystemId(null);
  };

  // Determine active anatomy mode label
  const getAnatomyModeLabel = () => {
    if (selectedOrganId) return "Organ Mode";
    if (selectedSystemId) return "Body Systems";
    return "Overview";
  };

  const activeOrgan = ORGANS_DATA.find((o) => o.id === selectedOrganId) || null;

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      theme === "dark" ? "bg-gray-950 text-white" : "bg-slate-50 text-slate-900"
    }`}>
      {/* Loading Overlay */}
      {loading && <LoadingScreen theme={theme} onComplete={() => setLoading(false)} />}

      {/* Main Elegant Navbar */}
      <Navigation
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Spacing for Header */}
      <div className="h-16" />

      {/* SECTION: HOME (CINEMATIC HERO) */}
      {activeSection === "home" && (
        <div className="relative overflow-hidden min-h-[calc(100vh-4rem)] flex items-center">
          {/* Scientific Overlay Grids */}
          <div className={`absolute inset-0 pointer-events-none opacity-40 ${
            theme === "dark" ? "cyber-grid" : "cyber-grid-light"
          }`} />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Cinematic Panel */}
              <div className="lg:col-span-5 text-left space-y-6">
                <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-mono border ${
                  theme === "dark" 
                    ? "bg-teal-500/10 border-teal-500/30 text-teal-400" 
                    : "bg-blue-50 border-blue-200 text-blue-700"
                }`}>
                  <Activity className="h-3.5 w-3.5 animate-pulse" />
                  <span>3D SCANNER V2.0 ENGINE ACTIVE</span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                  Explore the <br />
                  <span className={`bg-clip-text text-transparent bg-gradient-to-r ${
                    theme === "dark"
                      ? "from-teal-400 via-cyan-400 to-emerald-400 text-shadow-teal"
                      : "from-blue-600 to-indigo-700"
                  }`}>
                    Human Body
                  </span>
                </h1>

                <p className={`text-base md:text-lg max-w-md ${
                  theme === "dark" ? "text-gray-400" : "text-slate-500"
                }`}>
                  Discover what keeps you alive — one organ at a time. Zoom, rotate, and interact with medically grouped systems in real-time.
                </p>

                {/* Hero Statistics */}
                <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-gray-800/40 font-mono">
                  <div>
                    <div className={`text-2xl font-bold ${theme === "dark" ? "text-teal-400" : "text-blue-600"}`}>10</div>
                    <div className="text-[9px] uppercase tracking-wider text-gray-500">Core Organs</div>
                  </div>
                  <div>
                    <div className={`text-2xl font-bold ${theme === "dark" ? "text-teal-400" : "text-blue-600"}`}>7</div>
                    <div className="text-[9px] uppercase tracking-wider text-gray-500">Body Systems</div>
                  </div>
                  <div>
                    <div className={`text-2xl font-bold ${theme === "dark" ? "text-teal-400" : "text-blue-600"}`}>100%</div>
                    <div className="text-[9px] uppercase tracking-wider text-gray-500">Interactive</div>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    onClick={() => setActiveSection("explore")}
                    className={`px-6 py-3.5 rounded-xl text-sm font-bold font-mono tracking-wider uppercase transition-all duration-300 flex items-center space-x-2 ${
                      theme === "dark"
                        ? "bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 border border-teal-500/30 shadow-[0_0_20px_rgba(20,184,166,0.15)] hover:shadow-[0_0_25px_rgba(20,184,166,0.25)]"
                        : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20"
                    }`}
                  >
                    <Compass className="h-4.5 w-4.5" />
                    <span>Explore Anatomy</span>
                  </button>

                  <button
                    onClick={() => setActiveSection("quiz")}
                    className={`px-6 py-3.5 rounded-xl text-sm font-bold font-mono tracking-wider uppercase transition-all duration-300 flex items-center space-x-2 border ${
                      theme === "dark"
                        ? "bg-slate-900 border-gray-800 text-gray-300 hover:bg-gray-800 hover:text-white"
                        : "bg-white border-slate-300 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <BookOpen className="h-4.5 w-4.5" />
                    <span>Take a Quiz</span>
                  </button>
                </div>
              </div>

              {/* Right Cinematic 3D Hero Preview */}
              <div className="lg:col-span-7 h-[380px] sm:h-[480px] lg:h-[580px] w-full relative rounded-3xl overflow-hidden border bg-slate-950/20 border-teal-500/10">
                {/* 3D Canvas */}
                <HumanBody3D
                  organs={ORGANS_DATA}
                  selectedOrganId={null}
                  selectedSystemId={null}
                  onOrganSelect={(organ) => {
                    if (organ) {
                      setActiveSection("explore");
                      setSelectedOrganId(organ.id);
                    }
                  }}
                  theme={theme}
                  cameraViewMode="front"
                  resetTrigger={0}
                />
                
                {/* Hover tip overlay */}
                <div className={`absolute bottom-4 left-4 right-4 flex items-center justify-between p-3.5 rounded-xl border pointer-events-none backdrop-blur-md ${
                  theme === "dark" ? "bg-slate-950/60 border-teal-500/20 text-white" : "bg-white/80 border-slate-200 text-slate-800"
                }`}>
                  <div className="flex items-center space-x-2.5">
                    <Rotate3d className={`h-5 w-5 animate-spin ${theme === "dark" ? "text-teal-400" : "text-blue-600"}`} style={{ animationDuration: "8s" }} />
                    <span className="text-xs font-medium font-sans">Rotate body silhouette to scan anatomical organs</span>
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* SECTION: EXPLORE (3D LAB INTERACTION) */}
      {activeSection === "explore" && (
        <div ref={explorerContainerRef} className="relative flex flex-col md:flex-row min-h-[calc(100vh-4rem)] w-full">
          {/* Custom scanlines/grid inside explorer */}
          <div className={`absolute inset-0 pointer-events-none opacity-40 ${
            theme === "dark" ? "cyber-grid" : "cyber-grid-light"
          }`} />

          {/* Left Panel: Search + Systems Select */}
          <div className="w-full md:w-80 flex-shrink-0 p-4 space-y-4 z-20 flex flex-col relative">
            <SearchBar
              onOrganSelect={(org) => handleOrganSelect(org)}
              theme={theme}
              selectedOrganId={selectedOrganId}
            />

            <BodySystemSelector
              selectedSystem={selectedSystemId}
              onSystemSelect={handleSystemSelect}
              theme={theme}
            />

            {/* Quick 3D Camera Controls dashboard */}
            <div className={`p-4 rounded-2xl border transition-all duration-300 ${
              theme === "dark" ? "bg-slate-900/40 border-teal-500/10 text-white" : "bg-white/70 border-slate-200 text-slate-900"
            } backdrop-blur-md`}>
              <div className="flex items-center space-x-2 mb-3.5">
                <Eye className={`h-4.5 w-4.5 ${theme === "dark" ? "text-teal-400" : "text-blue-600"}`} />
                <h3 className="text-xs font-bold font-mono tracking-wider uppercase">Camera Viewports</h3>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                {/* Reset button */}
                <button
                  onClick={handleResetCamera}
                  className={`flex items-center justify-center space-x-1.5 p-2 rounded-lg border transition-colors ${
                    theme === "dark"
                      ? "bg-slate-950 border-gray-800 text-gray-300 hover:text-white hover:bg-gray-800"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                  title="Reset 3D camera zoom/rotation"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Reset Camera</span>
                </button>

                {/* Fullscreen Button */}
                <button
                  onClick={toggleFullscreen}
                  className={`flex items-center justify-center space-x-1.5 p-2 rounded-lg border transition-colors ${
                    theme === "dark"
                      ? "bg-slate-950 border-gray-800 text-gray-300 hover:text-white hover:bg-gray-800"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                  title="Toggle Fullscreen 3D scanner"
                >
                  {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                  <span>{isFullscreen ? "Exit Full" : "Fullscreen"}</span>
                </button>

                {/* Front View */}
                <button
                  onClick={() => { setCameraViewMode("front"); setSelectedOrganId(null); }}
                  className={`flex items-center justify-center space-x-1 p-2 rounded-lg border transition-all ${
                    cameraViewMode === "front"
                      ? theme === "dark" ? "bg-teal-500/10 border-teal-500/30 text-teal-400" : "bg-blue-50 border-blue-200 text-blue-600"
                      : theme === "dark" ? "bg-slate-950 border-gray-800 text-gray-400 hover:text-white" : "bg-slate-50 border-slate-200 text-slate-600"
                  }`}
                >
                  <span>Front Scan</span>
                </button>

                {/* Back View */}
                <button
                  onClick={() => { setCameraViewMode("back"); setSelectedOrganId(null); }}
                  className={`flex items-center justify-center space-x-1 p-2 rounded-lg border transition-all ${
                    cameraViewMode === "back"
                      ? theme === "dark" ? "bg-teal-500/10 border-teal-500/30 text-teal-400" : "bg-blue-50 border-blue-200 text-blue-600"
                      : theme === "dark" ? "bg-slate-950 border-gray-800 text-gray-400 hover:text-white" : "bg-slate-50 border-slate-200 text-slate-600"
                  }`}
                >
                  <span>Back Scan</span>
                </button>
              </div>
            </div>
          </div>

          {/* Central 3D Interactive Space */}
          <div className="flex-grow h-[55vh] md:h-auto relative z-10">
            {/* HUD Header overlay info */}
            <div className="absolute top-4 left-4 pointer-events-none z-20 flex flex-col space-y-1 font-mono text-[10px]">
              <div className={`px-2.5 py-1 rounded border inline-block ${
                theme === "dark" ? "bg-slate-950/70 border-teal-500/20 text-teal-400" : "bg-white/80 border-slate-200 text-blue-600"
              }`}>
                SCANNER_MODE: <span className="font-bold">{getAnatomyModeLabel().toUpperCase()}</span>
              </div>
              {selectedSystemId && (
                <div className={`px-2.5 py-1 rounded border inline-block ${
                  theme === "dark" ? "bg-slate-950/70 border-teal-500/20 text-teal-400" : "bg-white/80 border-slate-200 text-slate-800"
                }`}>
                  FILTER: <span className="font-bold">{selectedSystemId.toUpperCase()} SYSTEM</span>
                </div>
              )}
            </div>

            <HumanBody3D
              organs={ORGANS_DATA}
              selectedOrganId={selectedOrganId}
              selectedSystemId={selectedSystemId}
              onOrganSelect={(org) => handleOrganSelect(org)}
              theme={theme}
              cameraViewMode={cameraViewMode}
              resetTrigger={resetCameraTrigger}
            />

            {/* Interactive help tooltip instructions overlay */}
            <div className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full border pointer-events-none z-20 text-[10px] font-semibold text-center whitespace-nowrap shadow-lg ${
              theme === "dark"
                ? "bg-slate-950/80 border-teal-500/20 text-gray-300"
                : "bg-white/90 border-slate-200 text-slate-600"
            }`}>
              Drag: Rotate | Scroll: Zoom | Click Organ: View Details
            </div>
          </div>

          {/* Right Panel: Detail Organ Info */}
          <OrganInfoPanel
            organ={activeOrgan}
            onClose={() => handleOrganSelect(null)}
            theme={theme}
          />
        </div>
      )}

      {/* SECTION: QUIZ */}
      {activeSection === "quiz" && (
        <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center">
          <div className={`absolute inset-0 pointer-events-none opacity-40 ${
            theme === "dark" ? "cyber-grid" : "cyber-grid-light"
          }`} />
          <div className="relative z-10 w-full">
            <QuizSection theme={theme} />
          </div>
        </div>
      )}

      {/* SECTION: ABOUT */}
      {activeSection === "about" && (
        <div className="max-w-4xl mx-auto py-12 px-6">
          <div className={`p-8 rounded-3xl border ${
            theme === "dark" ? "bg-slate-900/40 border-teal-500/10 text-white" : "bg-white border-slate-200 text-slate-900"
          } backdrop-blur-md space-y-6 relative`}>
            {/* Scientific Scan line decoration */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 to-indigo-500" />
            
            <h2 className="text-3xl font-extrabold tracking-tight flex items-center space-x-2">
              <Info className={`h-8 w-8 ${theme === "dark" ? "text-teal-400" : "text-blue-600"}`} />
              <span>About Anatomy.ai</span>
            </h2>

            <p className={`text-sm leading-relaxed ${theme === "dark" ? "text-gray-300" : "text-slate-600"}`}>
              Anatomy.ai is a premium 3D anatomical explorer developed as an interactive learning module for students, educators, and science enthusiasts. By combining hardware-accelerated 3D graphics (WebGL via Three.js) with rich scientific descriptions, it helps students discover the core components of the human body.
            </p>

            <div className="border-t border-gray-800/40 pt-6">
              <h3 className="text-lg font-bold font-mono tracking-wide uppercase mb-3">Controls Quick Reference</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className={`p-4 rounded-xl border ${theme === "dark" ? "bg-slate-950/50 border-gray-800" : "bg-slate-50 border-slate-100"}`}>
                  <h4 className="font-bold mb-1.5 flex items-center space-x-1.5">
                    <span>🖱️ Mouse controls</span>
                  </h4>
                  <p className={theme === "dark" ? "text-gray-400" : "text-slate-500"}>
                    Left-click and drag the workspace to rotate the human mannequin. Use the scroll wheel to zoom in and out.
                  </p>
                </div>
                <div className={`p-4 rounded-xl border ${theme === "dark" ? "bg-slate-950/50 border-gray-800" : "bg-slate-50 border-slate-100"}`}>
                  <h4 className="font-bold mb-1.5 flex items-center space-x-1.5">
                    <span>👆 Touch controls</span>
                  </h4>
                  <p className={theme === "dark" ? "text-gray-400" : "text-slate-500"}>
                    Drag with a single finger to rotate. Pinch out with two fingers to zoom, or drag two fingers to pan.
                  </p>
                </div>
                <div className={`p-4 rounded-xl border ${theme === "dark" ? "bg-slate-950/50 border-gray-800" : "bg-slate-50 border-slate-100"}`}>
                  <h4 className="font-bold mb-1.5 flex items-center space-x-1.5">
                    <span>🔍 Scanning focus</span>
                  </h4>
                  <p className={theme === "dark" ? "text-gray-400" : "text-slate-500"}>
                    Clicking on any glowing organ mesh in 3D automatically focuses the camera and pops open diagnostic details.
                  </p>
                </div>
              </div>
            </div>

            {/* Medical Disclaimer */}
            <div className={`p-4 rounded-xl border flex items-start space-x-3 text-xs ${
              theme === "dark"
                ? "bg-amber-500/5 border-amber-500/20 text-amber-300"
                : "bg-amber-50 border-amber-200 text-amber-900"
            }`}>
              <Shield className="h-5 w-5 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-bold mb-1 font-mono uppercase tracking-wider">Educational Disclaimer</h4>
                <p className="leading-relaxed">
                  The anatomical models, layouts, locations, and descriptions provided inside this tool are stylized for educational demonstration purposes and should not be treated as medically accurate references. Consult professional textbooks or certified sources for medical diagnostic analysis.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
