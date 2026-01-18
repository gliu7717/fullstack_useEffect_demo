import { useState, useEffect } from "react";

const App = () => {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchWeather = async () => {
    //reset the error state
    setError(null);
    //reset the weather state
    setWeather(null);
    //setLoading(true);

    try {
      // Make a network request to the Open-Meteo API for current weather in NYC
      const response = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=-74.01&current_weather=true"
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
    setTimeout(fetchWeather, 3000);
    //fetchWeather();
  }, []);
  //fetchWeather();

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial", textAlign: "center" }}>
      <h1>🌤️ Current Weather in New York City</h1>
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
