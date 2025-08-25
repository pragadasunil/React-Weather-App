import { motion } from "framer-motion";

export default function WeeklyForecast({ days = [] }) {
  if (!days.length) return null;

  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  return (
    <section className="bg-gradient-to-br from-blue-50 to-sky-100 rounded-3xl shadow-xl p-6 md:p-8 border border-blue-200">
      <h3 className="text-xl md:text-2xl font-bold mb-6 text-gray-800">5-Day Forecast</h3>

      <div className="space-y-4">
        {days.map((d, i) => {
          const dateObj = new Date(d.dateKey);

          const dayName = dateObj.toLocaleDateString("en-US", { weekday: "long" });
          const dateStr = dateObj.toLocaleDateString("en-US", { day: "numeric", month: "short" });

          let label = dayName;
          if (dateObj.getDate() === today.getDate() && dateObj.getMonth() === today.getMonth()) {
            label = "Today";
          } else if (dateObj.getDate() === tomorrow.getDate() && dateObj.getMonth() === tomorrow.getMonth()) {
            label = "Tomorrow";
          }

          // Determine temperature color based on average temp (simple logic)
          const avgTemp = (d.min + d.max) / 2;
          const tempColorClass = avgTemp > 25 ? "text-orange-400" : avgTemp < 15 ? "text-blue-500" : "text-indigo-600";


          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.02, boxShadow: "0 10px 20px rgba(0,0,0,0.08), 0 4px 8px rgba(0,0,0,0.04)" }}
              className="flex flex-col sm:flex-row sm:items-center justify-between bg-white/80 backdrop-blur-md rounded-2xl p-3 md:p-4 shadow-md hover:shadow-lg transition-all border border-gray-100"
            >
              {/* Left Side: Icon + Day */}
              <div className="flex items-center gap-3 mb-3 sm:mb-0 w-full sm:w-auto">
                <img
                  src={`https://openweathermap.org/img/wn/${d.icon}@2x.png`}
                  className="w-12 h-12 md:w-14 md:h-14 drop-shadow-sm flex-shrink-0"
                  alt={d.description}
                />
                <div className="flex-grow">
                  <p className="font-semibold text-gray-800 text-base md:text-lg">
                    {dateStr} – {label}
                  </p>
                  <p className="text-xs md:text-sm text-gray-700 capitalize">{d.description}</p>
                </div>
              </div>

              {/* Right Side: Weather Details */}
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-end gap-x-4 gap-y-2 text-sm md:text-base text-gray-700 w-full sm:w-auto sm:text-right">
                <div className="flex items-center gap-1">
                  <span className="text-blue-500">💧</span> {d.humidity}%
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-teal-500">💨</span> {d.wind} m/s
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-indigo-500">🌧</span> {d.pop}%
                </div>
                <p className={`font-extrabold text-lg md:text-xl ${tempColorClass}`}>
                  {Math.round(d.min)}° / {Math.round(d.max)}°C
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
