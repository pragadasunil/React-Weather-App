import { useEffect, useState } from "react";
import { getWeatherByCity } from "../services/weatherService";
import { RefreshCcw } from "lucide-react";
import { motion } from "framer-motion";

const CITY_LIST = [
  "Delhi",
  "Mumbai",
  "Bengaluru",
  "Chennai",
  "Hyderabad",
  "Kolkata",
  "Pune",
  "Ahmedabad",
];

export default function TopCities({ onSelectCity }) {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchCities() {
    setLoading(true);
    try {
      const results = [];
      for (const name of CITY_LIST) {
        const data = await getWeatherByCity(name);
        results.push({
          name,
          temp: Math.round(data.current.main?.temp ?? 0),
          feels: Math.round(data.current.main?.feels_like ?? 0),
          icon: data.current.weather?.[0]?.icon || "01d",
          desc: data.current.weather?.[0]?.description || "",
        });
      }
      setCards(results);
    } catch {
      /* no-op */
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCities();
  }, []);

  return (
    <aside className="relative bg-gradient-to-br from-blue-50 to-sky-100 rounded-3xl shadow-xl p-6 md:p-8 overflow-hidden border border-blue-200 min-h-[400px]">
      {/* Optional moving cloud layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute bg-blue-100/60 rounded-full blur-2xl opacity-70 ${
              i === 0 ? "w-48 h-24 top-10 left-[-50px]" :
              i === 1 ? "w-32 h-16 top-1/3 right-[-40px]" :
              "w-40 h-20 bottom-1/4 left-[-60px]"
            }`}
            initial={{ x: i % 2 === 0 ? "-150%" : "150%", opacity: 0.5 }}
            animate={{ x: i % 2 === 0 ? "150%" : "-150%", opacity: 0.8 }}
            transition={{ duration: 40 + i * 10, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-6 relative z-10">
        <h3 className="text-xl md:text-2xl font-bold text-gray-800">Top Cities (India)</h3>
        <button
          onClick={fetchCities}
          className="p-2 rounded-full bg-blue-100 hover:bg-blue-200 transition-all duration-200 shadow-sm"
          title="Refresh"
        >
          <RefreshCcw size={20} className="text-indigo-600" />
        </button>
      </div>

      {/* Loading skeletons */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-28 bg-blue-100/70 animate-pulse rounded-xl backdrop-blur-md border border-blue-200"
            ></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
          {cards.map((c, i) => (
            <motion.div
              key={c.name}
              whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0,0,0,0.1), 0 4px 8px rgba(0,0,0,0.05)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-white/80 backdrop-blur-md border border-gray-100 rounded-xl p-4 cursor-pointer flex flex-col justify-between shadow-md transition-all duration-300"
              onClick={() => onSelectCity(c.name)}
            >
              {/* Top Block: City Name, Description, Icon */}
              <div className="flex flex-col mb-3"> {/* Changed gap to mb for vertical spacing */}
                {/* City Name - ensures single line with ellipsis */}
                <p className="font-bold text-gray-800 text-lg whitespace-nowrap overflow-hidden text-ellipsis">
                  {c.name}
                </p>
                <div className="flex items-center gap-2 mt-1"> {/* Aligned icon and description */}
                  {/* Weather Icon */}
                  <img
                    src={`https://openweathermap.org/img/wn/${c.icon}@2x.png`}
                    alt={c.desc}
                    className="w-10 h-10 drop-shadow-sm flex-shrink-0"
                  />
                  {/* Weather Description */}
                  <p className="text-sm text-gray-700 capitalize flex-grow min-w-0">
                    {c.desc}
                  </p>
                </div>
              </div>

              {/* Bottom Block: Temperatures */}
              <div className="flex items-baseline justify-between pt-3 border-t border-gray-100"> {/* Added border-t for visual separation */}
                {/* Feels Like Temperature */}
                <span className="text-sm text-gray-600">Feels {c.feels}°C</span>
                {/* Original Temperature */}
                <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                  {c.temp}°C
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </aside>
  );
}
