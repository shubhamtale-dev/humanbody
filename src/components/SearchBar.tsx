import React, { useState, useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import { ORGANS_DATA } from "../data/organsData";
import type { Organ } from "../data/organsData";

interface SearchBarProps {
  onOrganSelect: (organ: Organ) => void;
  theme: "dark" | "light";
  selectedOrganId: string | null;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onOrganSelect,
  theme,
  selectedOrganId,
}) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Organ[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Update query when an organ is selected externally
  useEffect(() => {
    if (selectedOrganId) {
      const selected = ORGANS_DATA.find((o) => o.id === selectedOrganId);
      if (selected) {
        setQuery(selected.name);
      }
    } else {
      setQuery("");
    }
  }, [selectedOrganId]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim().length > 0) {
      const filtered = ORGANS_DATA.filter(
        (organ) =>
          organ.name.toLowerCase().includes(value.toLowerCase()) ||
          organ.system.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
      setIsOpen(true);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
  };

  const handleSelectOrgan = (organ: Organ) => {
    onOrganSelect(organ);
    setQuery(organ.name);
    setIsOpen(false);
  };

  const handleClear = () => {
    setQuery("");
    setSuggestions([]);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-md z-30">
      {/* Search Input Container */}
      <div
        className={`flex items-center w-full px-3 py-2 rounded-xl transition-all duration-300 border ${
          theme === "dark"
            ? "bg-slate-900/60 border-teal-500/20 text-white focus-within:border-teal-400 focus-within:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
            : "bg-white/80 border-slate-200 text-slate-900 focus-within:border-blue-400 focus-within:shadow-[0_0_15px_rgba(59,130,246,0.15)]"
        } backdrop-blur-md`}
      >
        <Search className={`h-5 w-5 mr-2 ${theme === "dark" ? "text-teal-400/60" : "text-slate-400"}`} />
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => query.trim().length > 0 && setIsOpen(true)}
          placeholder="Search an organ (e.g. Brain, Heart)..."
          className="w-full bg-transparent border-none outline-none text-sm font-medium placeholder-gray-400"
        />
        {query && (
          <button
            onClick={handleClear}
            className={`p-1 rounded-full transition-colors hover:bg-gray-500/10 ${
              theme === "dark" ? "text-teal-400" : "text-slate-500"
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Suggestion Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div
          className={`absolute top-full left-0 right-0 mt-2 p-1.5 rounded-xl border max-h-64 overflow-y-auto no-scrollbar shadow-2xl transition-all duration-200 ${
            theme === "dark"
              ? "bg-slate-950/95 border-teal-500/30 text-white backdrop-blur-xl"
              : "bg-white/95 border-slate-200 text-slate-900 backdrop-blur-xl"
          }`}
        >
          <div className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider mb-1 ${
            theme === "dark" ? "text-teal-500/60" : "text-slate-400"
          }`}>
            Anatomical Entities ({suggestions.length})
          </div>
          {suggestions.map((organ) => (
            <button
              key={organ.id}
              onClick={() => handleSelectOrgan(organ)}
              className={`flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-left text-sm transition-all duration-200 ${
                theme === "dark"
                  ? "hover:bg-teal-500/10 hover:text-teal-300"
                  : "hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              <div className="flex items-center space-x-2">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: organ.emissiveColor }}
                />
                <span className="font-semibold">{organ.name}</span>
              </div>
              <span className={`text-[11px] font-mono uppercase ${
                theme === "dark" ? "text-gray-400" : "text-slate-500"
              }`}>
                {organ.system}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Suggestion empty state */}
      {isOpen && suggestions.length === 0 && query.trim().length > 0 && (
        <div
          className={`absolute top-full left-0 right-0 mt-2 p-4 rounded-xl border text-center text-xs font-mono tracking-wide ${
            theme === "dark"
              ? "bg-slate-950/95 border-red-500/20 text-red-400 backdrop-blur-xl"
              : "bg-white/95 border-slate-200 text-red-500 backdrop-blur-xl"
          }`}
        >
          No anatomical matching record found.
        </div>
      )}
    </div>
  );
};
