import React from 'react';

interface WeatherCardProps {
  city: string;
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ city, temperature, description, humidity, windSpeed, icon }) => {
  const iconUrl = `http://openweathermap.org/img/w/${icon}.png`;

  return (
    <div className="bg-white shadow-md rounded-lg p-6 max-w-sm mx-auto">
      <h2 className="text-2xl font-semibold mb-2">{city}</h2>
      <div className="flex items-center justify-center mb-4">
        <img src={iconUrl} alt={description} className="w-20 h-20" />
        <p className="text-4xl font-bold ml-4">{temperature}°C</p>
      </div>
      <p className="text-gray-700 capitalize mb-2">{description}</p>
      <p className="text-gray-700">Humidity: {humidity}%</p>
      <p className="text-gray-700">Wind Speed: {windSpeed} m/s</p>
    </div>
  );
};

export default WeatherCard;