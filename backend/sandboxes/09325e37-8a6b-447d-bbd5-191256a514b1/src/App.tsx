import React, { useState, useEffect } from 'react';
import WeatherCard from './components/WeatherCard';

interface WeatherData {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  weather: [{ description: string; icon: string }];
  wind: { speed: number };
}

const App: React.FC = () => {
  const [city, setCity] = useState<string>('London');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.REACT_APP_WEATHER_API_KEY}&units=metric`
        );

        if (!response.ok) {
          throw new Error('City not found');
        }

        const data: WeatherData = await response.json();
        setWeatherData(data);
        setError(null);
      } catch (err: any) {
        setWeatherData(null);
        setError(err.message || 'Could not fetch weather data.');
      }
    };

    fetchWeatherData();
  }, [city]);

  const handleCityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCity(event.target.value);
  };

  return (
    <div className="bg-gradient-to-br from-blue-200 to-blue-500 min-h-screen flex items-center justify-center py-10">
      <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-2xl shadow-2xl p-8 max-w-md w-full text-white">
        <h1 className="text-3xl font-semibold text-center mb-6">Weather Dashboard</h1>
        
        <div className="mb-4">
          <input
            type="text"
            placeholder="Enter city name"
            className="w-full px-4 py-2 rounded-md bg-gray-50 border-none text-black focus:ring-2 focus:ring-blue-300"
            value={city}
            onChange={handleCityChange}
          />
        </div>

        {error && <div className="text-red-500 mb-4">{error}</div>}

        {weatherData && (
          <WeatherCard weatherData={weatherData} />
        )}
      </div>
    </div>
  );
};

export default App;
