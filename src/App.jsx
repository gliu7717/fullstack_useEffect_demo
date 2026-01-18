import { useState, useEffect } from "react";

const App = () => {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState("New York");

  const cityCoordinates = {
    "New York": { lat: 40.71, lon: -74.01 },
    London: { lat: 51.51, lon: -0.13 },
    Tokyo: { lat: 35.68, lon: 139.69 },
  };

  const fetchWeather = async (cityName) => {
    //reset the error state
    setError(null);
    //reset the weather state
    setWeather(null);
    //setLoading(true);

    try {
      //get the city coordinates
      const { lat, lon } = cityCoordinates[cityName];
      console.log(lat, lon);

      // Make a network request to the Open-Meteo API for current weather in NYC
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Parse the response body as JSON
      const data = await response.json();

      // Extract the current weather from the response and save it in state
      setWeather(data.current_weather);
    } catch (err) {
      // If there's an error, log it to the console
      console.log(err.message);
      setError("Failed to load weather data.");
    } finally {
      //hide loading
      setLoading(false);
    }
  };

  // Automatically fetch weather data when the component mounts
  useEffect(() => {
    //setTimeout(fetchWeather, 3000);
    fetchWeather(city);
  }, [city]);
  //fetchWeather();

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial", textAlign: "center" }}>
      <h1>🌤️ Current Weather in {city}</h1>

      {/* <button
        onClick={fetchWeather}
        style={{
          padding: "10px,20px",
          fontSize: "16px",
          cursor: "pointer",
          marginBottom: "1rem",
        }}
      >
        Get Weather in New York
      </button> */}

      {loading && <p>Loading...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      <select
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ fontSize: "16px", padding: "8px", marginBottom: "1rem" }}
      >
        <option>New York</option>
        <option>London</option>
        <option>Tokyo</option>
      </select>

      {weather && (
        <div>
          <p>Temperature: {weather.temperature}°C</p>
          <p>Wind Speed: {weather.windspeed} km/h</p>
        </div>
      )}
    </div>
  );
};

export default App;
