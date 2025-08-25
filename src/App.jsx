import { useEffect, useMemo, useState, useRef } from "react";
import Header from "./components/Header";
import CurrentWeather from "./components/CurrentWeather";
import HourlyForecast from "./components/HourlyForecast";
import WeeklyForecast from "./components/WeeklyForecast";
import TopCities from "./components/TopCities";
import Footer from "./components/Footer";
import LocationPrompt from "./components/LocationPrompt";

import {
  getWeatherByCity,
  getWeatherByCoords,
  groupForecastByDay,
} from "./services/weatherService";

export default function App() {
  const DEFAULT_CITY = "Visakhapatnam";
  const [activeCity, setActiveCity] = useState(null);
  const [wx, setWx] = useState(null);
  const [daily, setDaily] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showLocPrompt, setShowLocPrompt] = useState(false);
  const [locDenied, setLocDenied] = useState(false);
  const initDoneRef = useRef(false);

  const fetchByCity = async (cityName) => {
    try {
      setLoading(true);
      setError("");
      const data = await getWeatherByCity(cityName);
      setWx(data);
      setActiveCity(data.current?.name || cityName);
      setDaily(groupForecastByDay(data.forecast?.list || []).slice(0, 5));
    } catch (e) {
      setError("❌ Failed to load weather for the selected city.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const fetchByCoords = async (lat, lon, label = "Your Location") => {
    try {
      setLoading(true);
      setError("");
      const data = await getWeatherByCoords(lat, lon);
      setWx(data);
      setActiveCity(data.current?.name || label);
      setDaily(groupForecastByDay(data.forecast?.list || []).slice(0, 5));
    } catch (e) {
      setError("❌ Failed to load weather for your location.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleUseMyLocation = () => {
    if (!("geolocation" in navigator)) {
      setLocDenied(true);
      setShowLocPrompt(false);
      localStorage.setItem("locationStatus", "denied");
      fetchByCity(DEFAULT_CITY);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setShowLocPrompt(false);
        setLocDenied(false);
        localStorage.setItem("locationStatus", "granted");
        fetchByCoords(latitude, longitude);
      },
      () => {
        setLocDenied(true);
        setShowLocPrompt(false);
        localStorage.setItem("locationStatus", "denied");
        fetchByCity(DEFAULT_CITY);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleDismissPrompt = () => {
    setShowLocPrompt(false);
    localStorage.setItem("locationStatus", "denied");
    fetchByCity(DEFAULT_CITY);
  };

  useEffect(() => {
    const locationStatus = localStorage.getItem("locationStatus");
    if (!initDoneRef.current) {
      if (locationStatus === "granted") {
        handleUseMyLocation();
        initDoneRef.current = true;
      } else if (locationStatus === "denied") {
        fetchByCity(DEFAULT_CITY);
        setLocDenied(true);
        initDoneRef.current = true;
      }
    }

    const checkPermission = async () => {
      if ("permissions" in navigator && navigator.permissions.query) {
        try {
          const result = await navigator.permissions.query({ name: "geolocation" });
          if (!initDoneRef.current) {
            if (result.state === "granted") handleUseMyLocation();
            else if (result.state === "prompt") setShowLocPrompt(true);
            else if (result.state === "denied") {
              setLocDenied(true);
              fetchByCity(DEFAULT_CITY);
            }
            initDoneRef.current = true;
          }
          result.onchange = () => {
            if (result.state === "granted") handleUseMyLocation();
            else if (result.state === "denied") {
              setLocDenied(true);
              fetchByCity(DEFAULT_CITY);
            } else setShowLocPrompt(true);
          };
        } catch {
          if (!initDoneRef.current) setShowLocPrompt(true);
        }
      } else if (!initDoneRef.current) setShowLocPrompt(true);
    };

    checkPermission();
  }, []);

  const next12 = useMemo(() => (wx?.forecast?.list || []).slice(0, 8), [wx]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-100 text-gray-900 flex flex-col">
      <div className="container mx-auto px-4 py-6 md:py-10 flex-1 space-y-6">
        <Header
          activeCity={activeCity || DEFAULT_CITY}
          onSearch={(cityText) => fetchByCity(cityText)}
        />

        {error && (
          <div className="mt-4 bg-red-100 text-red-700 font-medium px-4 py-3 rounded-xl shadow-md animate-fadeIn border border-red-200">
            {error}
          </div>
        )}

        {showLocPrompt && (
          <LocationPrompt
            onAllow={handleUseMyLocation}
            onDismiss={handleDismissPrompt}
          />
        )}

        {locDenied && !showLocPrompt && (
          <div className="mt-4 bg-amber-50 text-amber-700 font-medium px-4 py-3 rounded-xl shadow-md flex items-center justify-between animate-fadeIn text-sm border border-amber-100">
            <span>🌍 Enable location for accurate local weather.</span>
            <button
              className="ml-3 inline-flex items-center px-4 py-2 rounded-lg bg-amber-500 text-white hover:bg-amber-600 transition-all duration-300 shadow-md text-sm"
              onClick={handleUseMyLocation}
            >
              Retry
            </button>
          </div>
        )}

        <main className="space-y-6">
          <CurrentWeather loading={loading} data={wx?.current} city={activeCity || DEFAULT_CITY} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="overflow-x-auto scrollbar-hide">
                {/* HourlyForecast will be updated when its code is provided */}
                <HourlyForecast list={next12} />
              </div>

              {/* WeeklyForecast will be updated when its code is provided */}
              <WeeklyForecast days={daily} />
            </div>

            {/* TopCities will be updated when its code is provided */}
            <TopCities onSelectCity={(name) => fetchByCity(name)} />
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}