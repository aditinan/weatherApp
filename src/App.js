// import "./styles/weatherAnimations.css";
import React, { useState, useEffect } from "react";
import WeatherIcon from "./components/WeatherIcon";
import WeatherBackground from "./components/WeatherBackground"; // new component
import WeatherGif from "./icons/weather.svg";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);

  const API_KEY = "42a1b199418dd429926bb87332030726";

  const fetchWeatherByCity = async (cityName) => {
    try {
      setError("");
      setWeather(null);
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();
      setWeather({
        name: data.name,
        temp: data.main.temp,
        condition: data.weather[0].main,
      });
      setHistory((prev) =>
        prev.includes(data.name) ? prev : [data.name, ...prev].slice(0, 5)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const fetchWeatherByLocation = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) throw new Error("Location not found");
      const data = await res.json();
      setWeather({
        name: data.name,
        temp: data.main.temp,
        condition: data.weather[0].main,
      });
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        fetchWeatherByLocation(latitude, longitude);
      },
      () => setError("Location access denied. Please search manually.")
    );
  }, []);

  return (
    <WeatherBackground condition={weather?.condition}>
      <div className="flex flex-col items-center w-full max-w-md">
        {/* Header with weather GIF and current temperature */}
        <h1 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
          <img src={WeatherGif} alt="Weather" className="w-8 h-8 animate-bounce" />
          Weather App
          {weather && (
            <span className="ml-2 text-xl font-semibold text-yellow-300">
              {weather.temp}°C
            </span>
          )}
        </h1>

        {/* Search bar */}
        <div className="flex gap-2 mb-4 w-full">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={() => fetchWeatherByCity(city)}
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg"
          >
            Search
          </button>
        </div>

        {error && <p className="text-red-200 mb-3">{error}</p>}

        {weather && (
          <div className="bg-white/80 rounded-2xl shadow-lg p-6 text-center w-full mb-6">
            <h2 className="text-xl font-semibold">{weather.name}</h2>
            <WeatherIcon condition={weather.condition} />
            <p className="text-3xl font-bold">{weather.temp}°C</p>
            <p className="text-gray-700">{weather.condition}</p>
          </div>
        )}

        {history.length > 0 && (
          <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 w-full mb-6">
            <h3 className="text-white font-semibold mb-2">Recent Searches</h3>
            <ul className="space-y-1">
              {history.map((c, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => fetchWeatherByCity(c)}
                    className="text-indigo-100 hover:text-white underline"
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </WeatherBackground>
  );
}
