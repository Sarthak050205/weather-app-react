import { useState } from "react";
import "./App.css";
import useWeather from "./components/GetWeather";

function App() {
  const [city, setCity] = useState("");
  const [searchCity, setSearchCity] = useState("");

  const { weather, loading, error } = useWeather(searchCity);

  const handleSearch = () => {
    if (!city.trim()) return;
    setSearchCity(city.trim());
    setCity(""); // clear input
  };

  return (
    <div className="weather-container">
      <h1>Weather App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
        />

        <button onClick={handleSearch}>Search</button>
      </div>

      {/* Default message */}
      {!weather && !loading && !error && (
        <p>🔍 Search for a city to see weather</p>
      )}

      {/* Loading */}
      {loading && <p>Loading...</p>}

      {/* Error */}
      {error && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          {error}
        </p>
      )}

      {/* Weather Data */}
      {weather && (
        <div className="weather-Call">
          <h2>{weather.name.toUpperCase()}</h2>
          <p>🌡️ {weather.main.temp} °C</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>💨 Wind: {weather.wind.speed} km/h</p>
          <p>☁️ {weather.weather[0].main}</p>
        </div>
      )}
    </div>
  );
}

export default App;