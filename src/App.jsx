import { useState } from "react";
import "./App.css";
import useWeather from "./components/GetWeather";

function App() {
  const [city, setCity] = useState("");
  const [searchCity, setSearchCity] = useState("");

  const { weather, loading, error } = useWeather(searchCity);

  return (
    <div className="weather-container">
      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={() => setSearchCity(city)}>Search</button>

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {weather && (
        <div className="weather-Call">
          <h2>{weather.name}</h2>
          <p>Temp: {weather.main.temp} °C</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} km/h</p>
        </div>
      )}
    </div>
  );
}

export default App;