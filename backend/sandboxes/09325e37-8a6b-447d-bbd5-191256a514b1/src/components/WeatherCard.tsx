import React from 'react';

interface WeatherData {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  weather: [{ description: string; icon: string }];
  wind: { speed: number };
}

interface WeatherCardProps {
  weatherData: WeatherData;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ weatherData }) => {
  const { name, main, weather, wind } = weatherData;

  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <div className="bg-white bg-opacity-30 backdrop-blur-lg rounded-xl shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-2">{name}</h2>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <img src={iconUrl} alt={weather[0].description} className="w-16 h-16 mr-2" />
          <p className="text-lg font-medium">{weather[0].description}</p>
        </div>
        <p className="text-3xl font-bold">{main.temp}°C</p>
      </div>
      <div className="flex justify-between">
        <p>Humidity: {main.humidity}%</p>
        <p>Wind Speed: {wind.speed} m/s</p>
      </div>
    </div>
  );
};

export default WeatherCard;
