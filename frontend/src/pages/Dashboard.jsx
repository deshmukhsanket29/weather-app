import React, { useState } from "react";
import Navbar from "../components/Navbar";
import WeatherCard from "../components/WeatherCard";
import History from "../components/History";
import { getWeather } from "../api";

const Dashboard = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [history, setHistory] = useState([]);

  const handleSearch = async (searchCity = null) => {
    const cityToSearch = searchCity || city;
    if (!cityToSearch) return;

    try {
      const data = await getWeather(cityToSearch);

      if (data.cod !== 200) {
        alert("City not found");
        return;
      }

      setWeather(data);
      setHistory([cityToSearch, ...history.filter(h => h !== cityToSearch)]);
      if (!searchCity) {
        setCity("");
      }
    } catch (err) {
      console.log(err);
      alert("Error fetching weather");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // Get current date and time
  const getCurrentDateTime = () => {
    const now = new Date();
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return now.toLocaleDateString('en-US', options);
  };

  // Get weather icon based on condition
  const getWeatherIcon = (condition) => {
    if (!condition) return '🌤️';
    const lowerCondition = condition.toLowerCase();
    if (lowerCondition.includes('clear') || lowerCondition.includes('sun')) return '☀️';
    if (lowerCondition.includes('cloud') || lowerCondition.includes('overcast')) return '☁️';
    if (lowerCondition.includes('rain') || lowerCondition.includes('drizzle')) return '🌧️';
    if (lowerCondition.includes('thunder') || lowerCondition.includes('storm')) return '⛈️';
    if (lowerCondition.includes('snow') || lowerCondition.includes('sleet')) return '❄️';
    if (lowerCondition.includes('mist') || lowerCondition.includes('fog') || lowerCondition.includes('haze')) return '🌫️';
    return '🌤️';
  };

  return (
    <div className="app-container">
      {/* Background */}
      <div className="app-background"></div>
      
      {/* Snowfall Animation */}
      <div className="snowfall-container">
        {Array.from({ length: 20 }).map((_, index) => (
          <div key={index} className="snowflake"></div>
        ))}
      </div>

      {/* Main Dashboard Grid Layout */}
      <div className="dashboard-container">
        {/* Header */}
        <header className="dashboard-header glass-panel">
          <div className="header-brand">
            <span className="header-icon">🌦️</span>
            <h1 className="header-title">WeatherX Dashboard</h1>
          </div>
          <Navbar 
            city={city} 
            setCity={setCity} 
            handleSearch={handleSearch}
            handleKeyPress={handleKeyPress}
          />
        </header>

        {/* Weather Content */}
        {weather && weather.main ? (
          <>
            {/* Main Weather Section */}
            <div className="weather-main-grid">
              {/* Weather Card - Hero */}
              <WeatherCard 
                data={weather} 
                getCurrentDateTime={getCurrentDateTime}
                getWeatherIcon={getWeatherIcon}
              />

              {/* Details Panel - 2x3 Grid */}
              <div className="details-panel glass-panel">
                <div className="condition-text">
                  {weather.weather[0].description}
                </div>
                <div className="details-grid">
                  <div className="detail-card">
                    <span className="detail-icon">💧</span>
                    <div className="detail-content">
                      <span className="detail-label">Humidity</span>
                      <span className="detail-value">{weather.main.humidity}%</span>
                    </div>
                  </div>
                  <div className="detail-card">
                    <span className="detail-icon">💨</span>
                    <div className="detail-content">
                      <span className="detail-label">Wind Speed</span>
                      <span className="detail-value">{weather.wind.speed} m/s</span>
                    </div>
                  </div>
                  <div className="detail-card">
                    <span className="detail-icon">🌡️</span>
                    <div className="detail-content">
                      <span className="detail-label">Feels Like</span>
                      <span className="detail-value">{Math.round(weather.main.feels_like)}°</span>
                    </div>
                  </div>
                  <div className="detail-card">
                    <span className="detail-icon">🔺</span>
                    <div className="detail-content">
                      <span className="detail-label">High</span>
                      <span className="detail-value">{Math.round(weather.main.temp_max)}°</span>
                    </div>
                  </div>
                  <div className="detail-card">
                    <span className="detail-icon">🔻</span>
                    <div className="detail-content">
                      <span className="detail-label">Low</span>
                      <span className="detail-value">{Math.round(weather.main.temp_min)}°</span>
                    </div>
                  </div>
                  <div className="detail-card">
                    <span className="detail-icon">☁️</span>
                    <div className="detail-content">
                      <span className="detail-label">Clouds</span>
                      <span className="detail-value">{weather.clouds.all}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* History Section */}
            <History history={history} onSearch={handleSearch} />
          </>
        ) : (
          /* No Data State */
          <div className="no-data-container">
            <div className="no-data-content">
              <div className="no-data-icon">🌤️</div>
              <h2>Welcome to WeatherX</h2>
              <p>Search for a city to see the weather forecast</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
