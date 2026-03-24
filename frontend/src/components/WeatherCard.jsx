import React from "react";

const WeatherCard = ({ data, getCurrentDateTime, getWeatherIcon }) => {
  if (!data || !data.weather || !data.main) return null;

  return (
    <div className="weather-card glass-panel">
      <div className="weather-card-header">
        <div className="weather-main-icon">
          {getWeatherIcon(data.weather[0].main)}
        </div>
      </div>
      <div className="weather-card-body">
        <div className="weather-temp">
          {Math.round(data.main.temp)}°
        </div>
        <div className="weather-city">
          {data.name}
        </div>
        <div className="weather-datetime">
          {getCurrentDateTime()}
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
