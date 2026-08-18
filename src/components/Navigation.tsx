import React, { useState } from "react";
import { Dna, Sun, Moon, Menu, X, HelpCircle, Compass, Home, BookOpen } from "lucide-react";

interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeSection,
  setActiveSection,
  theme,
  setTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "explore", label: "Explore", icon: Compass },
    { id: "quiz", label: "Quiz", icon: BookOpen },
    { id: "about", label: "About", icon: HelpCircle },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        theme === "dark"
          ? "bg-gray-950/70 border-teal-500/20 text-white backdrop-blur-md"
          : "bg-white/80 border-slate-200 text-slate-900 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setActiveSection("home")}
          >
            <div className={`p-2 rounded-lg transition-all duration-300 ${
              theme === "dark" 
                ? "bg-teal-500/10 group-hover:bg-teal-500/20 text-teal-400" 
                : "bg-blue-500/10 group-hover:bg-blue-500/20 text-blue-600"
            }`}>
              <Dna className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <span className={`font-bold tracking-wider text-lg ${
                theme === "dark" 
                  ? "bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent" 
                  : "bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
              }`}>
                ANATOMY.AI
              </span>
              <span className={`hidden sm:inline-block text-[10px] block font-mono tracking-widest ${
                theme === "dark" ? "text-teal-500/60" : "text-blue-500/60"
              }`}>
                &nbsp;CORE EXPLORER V1.0
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? theme === "dark"
                        ? "bg-teal-500/10 text-teal-400 border border-teal-500/30 shadow-[0_0_12px_rgba(20,184,166,0.15)]"
                        : "bg-blue-50 text-blue-600 border border-blue-200"
                      : theme === "dark"
                      ? "text-gray-300 hover:text-white hover:bg-gray-800/40"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className={`h-5 w-[1px] ${theme === "dark" ? "bg-gray-800" : "bg-slate-200"}`} />

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all duration-300 border ${
                theme === "dark"
                  ? "bg-gray-900 border-gray-800 text-yellow-400 hover:bg-gray-800"
                  : "bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200"
              }`}
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>
          </div>

          {/* Mobile Menu & Theme Toggle */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg border ${
                theme === "dark"
                  ? "bg-gray-900 border-gray-800 text-yellow-400"
                  : "bg-slate-100 border-slate-200 text-slate-600"
              }`}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg ${
                theme === "dark"
                  ? "bg-gray-900 text-gray-400 hover:text-white"
                  : "bg-slate-100 text-slate-600 hover:text-slate-900"
              }`}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panels */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-b animate-in slide-in-from-top duration-200 ${
            theme === "dark"
              ? "bg-gray-950 border-teal-500/20 text-white"
              : "bg-white border-slate-200 text-slate-900"
          }`}
        >
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-base font-medium transition-all ${
                    isActive
                      ? theme === "dark"
                        ? "bg-teal-500/10 text-teal-400 border border-teal-500/20"
                        : "bg-blue-50 text-blue-600 border border-blue-100"
                      : theme === "dark"
                      ? "text-gray-300 hover:text-white hover:bg-gray-900"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};
