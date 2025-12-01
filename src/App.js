import { useState } from "react";
import "./App.css";
import { WeatherCard } from "./WeatherCard";

let API_KEY = "5529cb2a32d2478290284321250112";

function App() {
  const [city, setCity] = useState("");
  const [isLoading, setIsLoading] = useState(false); // Fixed typo
  const [showData, setShowData] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const fetchWeather = async (cityname) => {
    setIsLoading(true);
    setShowData(false);
    setError(null);
    setData(null);
    
    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${cityname}`
      );
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || "Failed to fetch weather data");
      }
      
      const weatherData = await response.json();
      console.log(weatherData);
      setData(weatherData);
      setIsLoading(false);
      setShowData(true);
      
    } catch (err) {
      console.error(err);
      setIsLoading(false);
      setShowData(false);
      setError(err.message);
      alert(`Failed to fetch weather data: ${err.message}`);
    }
  };

  const searchWeather = () => {
    console.log(city);
    if (!city.trim()) {
      alert("Please enter a city name");
      return;
    }
    fetchWeather(city);
  };

  return (
    <div className="main_div">
      <div className="search_div">
        <input
          type="text"
          placeholder="Enter City Name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={searchWeather}>Search</button>
      </div>
      {isLoading ? <p>Loading data...</p> : null} {/* Fixed to isLoading */}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {showData && data && (
        <div className="display weather-cards"> {/* Added weather-cards class */}
          <WeatherCard name={"Temperature"} data={`${data.current.temp_c}°C`} />
          <WeatherCard name={"Humidity"} data={`${data.current.humidity}%`} />
          <WeatherCard name={"Condition"} data={data.current.condition.text} />
          <WeatherCard name={"Wind Speed"} data={`${data.current.wind_kph} kph`} />
        </div>
      )}
    </div>
  );
}

export default App;