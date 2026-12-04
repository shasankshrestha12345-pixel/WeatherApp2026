import axios from "axios";
import { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const CITIES = [
  "Kathmandu",
  "Pokhara",
  "Hetauda",
  "Butwal",
  "Birgunj",
  "London",
  "Tokyo",
  "New York",
];

function Home() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("Kathmandu");

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  const [unit, setUnit] = useState(
    localStorage.getItem("unit") || "metric"
  );

  // Fetch weather whenever the city or the unit changes
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await axios.get(
          "https://api.openweathermap.org/data/2.5/weather",
          { params: { q: city, appid: API_KEY, units: unit } }
        );
        setWeather(response.data);
      } catch (error) {
        console.log(error);
        setWeather(null);
      }
    };

    fetchWeather();
  }, [city, unit]);

  // Save preferences to Local Storage
  useEffect(() => {
    localStorage.setItem("unit", unit);
  }, [unit]);

  useEffect(() => {
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  // Automatic background colour
  const getBackgroundColor = () => {
    const condition = weather?.weather[0]?.main;

    switch (condition) {
      case "Clear":
        return "skyblue";
      case "Clouds":
        return "lightgray";
      case "Rain":
        return "lightslategray";
      case "Mist":
        return "lightblue";
      case "Haze":
        return "lightyellow";
      case "Thunderstorm":
        return "darkgray";
      default:
        return "white";
    }
  };

  const textColor = darkMode ? "#ffffff" : "#000000";

  const buttonStyle = {
    padding: "12px",
    margin: "5px",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: darkMode ? "#ffffff" : "#222222",
    color: darkMode ? "#000000" : "#ffffff",
    border: "none",
  };

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#121212" : getBackgroundColor(),
        color: textColor,
        minHeight: "100vh",
        textAlign: "center",
        padding: "30px",
        transition: "background-color 0.5s",
      }}
    >
      <h1 style={{ color: textColor }}>Weather Application</h1>

      {/* Light and Dark Mode Toggle */}
      <button onClick={() => setDarkMode(!darkMode)} style={buttonStyle}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <br />

      {/* Metric and Imperial Toggle */}
      <button
        onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")}
        style={buttonStyle}
      >
        {unit === "metric"
          ? "Switch to Imperial (°F)"
          : "Switch to Metric (°C)"}
      </button>

      <p>Current Unit: {unit === "metric" ? "Metric" : "Imperial"}</p>

      {/* City Dropdown */}
      <label htmlFor="city-select" style={{ marginRight: "10px" }}>
        Select city:
      </label>
      <select
        id="city-select"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{
          padding: "10px",
          fontSize: "18px",
          borderRadius: "5px",
          backgroundColor: darkMode ? "#333333" : "#ffffff",
          color: textColor,
          colorScheme: darkMode ? "dark" : "light",
        }}
      >
        {CITIES.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>

      <h2 style={{ color: textColor }}>{city}</h2>

      {weather && weather.main ? (
        <div>
          <h2 style={{ color: textColor }}>Temperature</h2>
          <p>
            {weather.main.temp.toFixed(1)}
            {unit === "metric" ? " °C" : " °F"}
          </p>

          <h2 style={{ color: textColor }}>Humidity</h2>
          <p>{weather.main.humidity}%</p>

          <h2 style={{ color: textColor }}>Conditions</h2>
          <p>{weather.weather[0].description}</p>

          <h2 style={{ color: textColor }}>Visibility</h2>
          <p>
            {unit === "metric"
              ? `${(weather.visibility / 1000).toFixed(1)} km`
              : `${(weather.visibility / 1609.344).toFixed(1)} miles`}
          </p>
        </div>
      ) : (
        <p>Loading or weather data unavailable...</p>
      )}
    </div>
  );
}

export default Home;