import axios from "axios";

const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY || "YOUR_API_KEY";
const BASE = "https://api.openweathermap.org/data/2.5";

// --- GEO ---
export async function getCitySuggestions(query, limit = 5) {
  if (!query) return [];
  const { data } = await axios.get("https://api.openweathermap.org/geo/1.0/direct", {
    params: { q: query, limit, appid: API_KEY },
  });
  return data; // [{ name, lat, lon, state, country }]
}

// --- Weather by City Name ---
export async function getWeatherByCity(city) {
  const [current, forecast] = await Promise.all([
    axios.get(`${BASE}/weather`, { params: { q: city, units: "metric", appid: API_KEY } }),
    axios.get(`${BASE}/forecast`, { params: { q: city, units: "metric", appid: API_KEY } }),
  ]);
  return { current: current.data, forecast: forecast.data }; // forecast.list (3-hourly, 5 days)
}

// --- Weather by Coordinates (used after geolocation) ---
export async function getWeatherByCoords(lat, lon) {
  const [current, forecast] = await Promise.all([
    axios.get(`${BASE}/weather`, { params: { lat, lon, units: "metric", appid: API_KEY } }),
    axios.get(`${BASE}/forecast`, { params: { lat, lon, units: "metric", appid: API_KEY } }),
  ]);
  return { current: current.data, forecast: forecast.data };
}

// --- Helpers: transform 5-day/3-hour forecast to daily min/max (up to 5 days) ---
export function groupForecastByDay(forecastList) {
  const byDay = new Map();
  forecastList.forEach(item => {
    const d = new Date(item.dt * 1000);
    const key = d.toLocaleDateString("en-US", { year: "numeric", month: "2-digit", day: "2-digit" });
    if (!byDay.has(key)) byDay.set(key, []);
    byDay.get(key).push(item);
  });
  // produce compact daily cards
  return Array.from(byDay.entries()).map(([dateKey, items]) => {
    const temps = items.map(i => i.main.temp);
    const min = Math.min(...temps);
    const max = Math.max(...temps);
    // pick icon around midday if possible, else first
    let midday = items.find(i => new Date(i.dt * 1000).getHours() === 12) || items[Math.floor(items.length / 2)];
    const icon = midday.weather?.[0]?.icon || "01d";
    const description = midday.weather?.[0]?.description || "";
    const pop = Math.round(((items.reduce((s, i) => s + (i.pop || 0), 0) / items.length) || 0) * 100);
    const wind = Math.round(items.reduce((s, i) => s + i.wind.speed, 0) / items.length);
    const humidity = Math.round(items.reduce((s, i) => s + i.main.humidity, 0) / items.length);
    return { dateKey, min, max, icon, description, pop, wind, humidity };
  });
}
