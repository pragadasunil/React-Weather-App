import { useEffect, useState } from "react";
import { getCitySuggestions } from "../services/weatherService";
import { FaCloudSun, FaSearch } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function Header({ onSearch }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [time, setTime] = useState(new Date());
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  // Live clock
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // Suggestions fetch
  useEffect(() => {
    let cancel = false;
    (async () => {
      if (query.length >= 3) {
        try {
          const res = await getCitySuggestions(query);
          if (!cancel) setSuggestions(res);
        } catch {
          if (!cancel) setSuggestions([]);
        }
      } else setSuggestions([]);
      setHighlightedIndex(-1);
    })();
    return () => (cancel = true);
  }, [query]);

  const handleKeyDown = (e) => {
    if (!suggestions.length) return;
    if (e.key === "ArrowDown") setHighlightedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    else if (e.key === "ArrowUp") setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    else if (e.key === "Enter") {
      e.preventDefault();
      if (highlightedIndex >= 0) onSearch(suggestions[highlightedIndex].name);
      else if (query.trim()) onSearch(query.trim());
      setQuery(""); setSuggestions([]); setHighlightedIndex(-1);
    }
  };

  return (
    <header className="w-full bg-gradient-to-r from-blue-50 to-sky-100 backdrop-blur-md rounded-2xl shadow-lg px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6 transition-all border border-blue-200">

      {/* Logo */}
      <div className="flex items-center gap-2 text-2xl font-medium bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-blue-600">
        <FaCloudSun className="text-yellow-500 drop-shadow-md animate-pulse" />
        <span>
          Weather<span className="text-indigo-600">Pro</span>
        </span>
      </div>

      {/* Search Bar */}
      <div className="relative w-full md:max-w-lg mx-auto">
        <div className="flex items-center bg-white/90 backdrop-blur-lg rounded-full px-4 py-2 shadow-md focus-within:ring-2 focus-within:ring-blue-400 transition-all border border-gray-200">
          <FaSearch className="text-gray-500 mr-2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search city..."
            className="bg-transparent w-full outline-none text-gray-900 placeholder-gray-500"
          />
          <button
            onClick={() => { if (query.trim()) onSearch(query.trim()); setQuery(""); setSuggestions([]); setHighlightedIndex(-1); }}
            className="ml-2 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 text-white text-sm px-5 py-2 font-medium shadow-lg hover:scale-105 hover:shadow-xl transform transition-all duration-300"
          >
            Search
          </button>
        </div>

        {/* Suggestions with Framer Motion */}
        <AnimatePresence>
          {suggestions.length > 0 && (
            <motion.ul
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute left-0 right-0 mt-2 bg-white/95 backdrop-blur-lg rounded-xl shadow-xl overflow-hidden z-20 max-h-64 overflow-y-auto custom-scrollbar"
            >
              {suggestions.map((s, i) => (
                <li
                  key={`${s.lat}-${s.lon}-${i}`}
                  className={`px-4 py-2 cursor-pointer text-gray-800 text-sm transition-all duration-200
                    ${highlightedIndex === i
                      ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white"
                      : "hover:bg-blue-100 hover:text-indigo-800"
                    }`}
                  onMouseEnter={() => setHighlightedIndex(i)}
                  onClick={() => { onSearch(s.name); setQuery(""); setSuggestions([]); setHighlightedIndex(-1); }}
                >
                  {s.name}{s.state ? `, ${s.state}` : ""}, {s.country}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      {/* Time & Date */}
      <div className="flex flex-col items-end gap-1 text-gray-700 text-sm md:text-base lg:text-lg font-medium">
        <span>{time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span>
        <span className="text-xs md:text-sm text-gray-600">{time.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" })}</span>
      </div>
    </header>
  );
}