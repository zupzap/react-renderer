import React, { useState, useEffect } from 'react';
import WeatherCard from './components/WeatherCard';

interface WeatherData {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  weather: [{
    description: string;
    icon: string;
  }];
  wind: {
    speed: number;
  };
}

const App: React.FC = () => {
  const [city, setCity] = useState<string>('London');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeatherData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.REACT_APP_WEATHER_API_KEY}&units=metric`
        );
        if (!response.ok) {
          throw new Error('City not found');
        }
        const data: WeatherData = await response.json();
        setWeatherData(data);
      } catch (err: any) {
        setError(err.message);
        setWeatherData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeatherData();
  }, [city]);

  const handleCityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCity(e.target.value);
  };

  return (
    <div className="bg-gray-100 min-h-screen py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-semibold text-center mb-6">Weather Dashboard</h1>
        <div className="flex justify-center mb-4">
          <input
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={handleCityChange}
            className="border rounded py-2 px-4 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {loading && <p className="text-center">Loading...</p>}
        {error && <p className="text-center text-red-500">Error: {error}</p>}

        {weatherData && (
          <WeatherCard
            city={weatherData.name}
            temperature={weatherData.main.temp}
            description={weatherData.weather[0].description}
            humidity={weatherData.main.humidity}
            windSpeed={weatherData.wind.speed}
            icon={weatherData.weather[0].icon}
          />
        )}
      </div>
    </div>
  );
};

export default App;