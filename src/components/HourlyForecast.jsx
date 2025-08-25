import { motion } from "framer-motion";
import { useRef } from "react";

export default function HourlyForecast({ list = [] }) {
  const containerRef = useRef(null);

  if (!list.length) return null;

  const next12 = list.slice(0, 12);

  const handleMouseDown = (e) => {
    const container = containerRef.current;
    if (!container) return; // Add null check for container

    container.classList.add("cursor-grabbing");

    const startX = e.pageX - container.offsetLeft;
    const scrollLeft = container.scrollLeft;

    const onMouseMove = (eMove) => {
      container.scrollLeft = scrollLeft - (eMove.pageX - startX);
    };

    const onMouseUp = () => {
      container.classList.remove("cursor-grabbing");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-sky-100 rounded-3xl shadow-xl p-6 md:p-8 overflow-hidden border border-blue-200">
      <h3 className="text-xl md:text-2xl font-bold mb-4 text-gray-800 px-2">
        Next 12 Hours
      </h3>

      <div
        ref={containerRef}
        className="flex gap-4 overflow-x-auto custom-scrollbar pb-3 cursor-grab scroll-smooth touch-pan-x"
        onMouseDown={handleMouseDown}
      >
        {next12.map((h, i) => {
          const t = new Date(h.dt * 1000);
          const hh = t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
          const icon = h.weather?.[0]?.icon || "01d";
          const temp = Math.round(h.main?.temp);
          const wind = Math.round(h.wind?.speed ?? 0);
          const humidity = h.main?.humidity;
          const precipitation = Math.round((h.pop || 0) * 100);

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.03, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
              whileTap={{ scale: 0.98 }}
              className="flex-shrink-0 w-[140px] bg-white/70 backdrop-blur-md rounded-2xl p-4 text-center shadow-md border border-gray-100 transition-all duration-300 transform"
            >
              <p className="text-sm font-semibold text-gray-700">{hh}</p>

              <img
                src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                alt={h.weather?.[0]?.description || "weather icon"}
                className="mx-auto my-1 w-12 h-12 drop-shadow-sm"
              />

              <p className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
                {temp}°C
              </p>

              <div className="mt-2 text-xs text-gray-700 grid grid-cols-1 gap-y-1 gap-x-2">
                <p className="flex items-center justify-center gap-1">
                  <span className="text-blue-500">💨</span> {wind} m/s
                </p>
                <p className="flex items-center justify-center gap-1">
                  <span className="text-teal-500">💧</span> {humidity}%
                </p>
                <p className="col-span-2 flex items-center justify-center gap-1 mt-1">
                  <span className="text-indigo-500">🌧</span> {precipitation}%
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}