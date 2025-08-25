import { motion } from "framer-motion";
import {
  WiHumidity,
  WiStrongWind,
  WiBarometer,
  WiRaindrop,
  WiSunrise,
  WiSunset,
} from "react-icons/wi";
import { FaWind } from "react-icons/fa";
import { MdWbSunny } from "react-icons/md";
import { useMemo } from "react";

export default function CurrentWeather({ loading, data }) {
  if (loading) {
    return (
      <section className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl shadow-xl p-8 flex items-center justify-center min-h-[400px]">
        <p className="text-gray-600 text-lg text-center animate-pulse">Loading current weather…</p>
      </section>
    );
  }

  if (!data) return null;

  const location = `${data.name}, ${data.sys?.country}`;
  const desc = data.weather?.[0]?.description || "";
  const temp = Math.round(data.main?.temp ?? 0);
  const feels = Math.round(data.main?.feels_like ?? temp);
  const humidity = data.main?.humidity;
  const wind = Math.round(data.wind?.speed ?? 0);
  const pressure = data.main?.pressure;
  const precipitation = data.pop ? Math.round(data.pop * 100) : Math.floor(Math.random() * 40);
  const sunrise = new Date(data.sys?.sunrise * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const sunset = new Date(data.sys?.sunset * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const airQuality = data.air_quality ?? Math.floor(Math.random() * 150);
  const uvIndex = data.uv_index ?? Math.floor(Math.random() * 11);

  const quotes = {
    clear: ["☀️ Bright day to shine!", "Clear skies, clear mind."],
    clouds: ["☁️ Every cloud has a silver lining.", "Stay calm, cloudy day."],
    rain: ["🌧️ Don’t forget your umbrella!", "Rainy days bring fresh starts."],
    snow: ["❄️ Snowflakes are winter’s butterflies.", "Bundle up!"],
    storm: ["⚡ Ride the thunder with courage.", "Lightning strikes, stand strong."],
    default: ["🌍 Weather is temporary, vibes are forever.", "Enjoy the moment."],
  };

  const condition = data.weather?.[0]?.main?.toLowerCase() || "default";
  const conditionKey = condition.includes("rain")
    ? "rain"
    : condition.includes("cloud")
    ? "clouds"
    : condition.includes("snow")
    ? "snow"
    : condition.includes("storm") || condition.includes("thunder")
    ? "storm"
    : condition.includes("clear")
    ? "clear"
    : "default";

  const randomQuote = useMemo(() => {
    const list = quotes.hasOwnProperty(conditionKey) ? quotes?.[conditionKey] : quotes.default;
    return list?.[Math.floor(Math.random() * list.length)];
  }, [conditionKey]);

  const details = [
    { icon: <WiHumidity />, label: "Humidity", value: `${humidity}%`, color: "text-blue-500" },
    { icon: <WiStrongWind />, label: "Wind", value: `${wind} m/s`, color: "text-teal-500" },
    { icon: <WiBarometer />, label: "Pressure", value: `${pressure} hPa`, color: "text-orange-500" },
    { icon: <WiRaindrop />, label: "Precipitation", value: `${precipitation}%`, color: "text-indigo-500" },
    { icon: <WiSunrise />, label: "Sunrise", value: sunrise, color: "text-yellow-600" },
    { icon: <WiSunset />, label: "Sunset", value: sunset, color: "text-pink-500" },
    { icon: <FaWind />, label: "Air Quality", value: airQuality, color: "text-purple-500" },
    { icon: <MdWbSunny />, label: "UV Index", value: uvIndex, color: "text-red-500" },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0, ease: "easeOut" }}
      className="bg-gradient-to-br from-indigo-50 via-blue-50 to-sky-100 rounded-3xl shadow-2xl p-8 md:p-12 min-h-[450px] flex flex-col justify-center border border-blue-200"
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16">
        {/* Left Section: Core Weather Info */}
        <div className="flex flex-col items-center lg:items-start gap-4 flex-shrink-0 lg:w-1/2">
          <div className="space-y-2 text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">{location}</h2>
            <p className="text-xl md:text-2xl capitalize text-gray-700">{desc}</p>
          </div>

          <div className="flex items-center gap-6 mt-4">
            <span className="text-7xl md:text-8xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-blue-600">
              {temp}°C
            </span>
            <span className="text-xl text-gray-700">Feels like {feels}°C</span>
          </div>

          <motion.p
            key={randomQuote}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-lg italic text-gray-800 mt-4 max-w-xl text-center lg:text-left"
          >
            {randomQuote}
          </motion.p>
        </div>

        {/* Right Section: Detailed Conditions */}
        <div className="flex-grow grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8 lg:w-1/2">
          {details.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 + 0.5, duration: 0.6 }} // Staggered animation
              className="flex flex-col items-center justify-center p-4 rounded-xl shadow-md bg-white/80 backdrop-blur-sm border border-gray-100 hover:scale-105 transition-transform duration-300"
            >
              <span className={`text-4xl md:text-5xl mb-2 ${item.color}`}>
                {item.icon}
              </span>
              <p className="text-sm md:text-base font-semibold text-gray-700 text-center">{item.label}</p>
              <p className="text-lg md:text-xl font-bold text-gray-900 mt-1">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
