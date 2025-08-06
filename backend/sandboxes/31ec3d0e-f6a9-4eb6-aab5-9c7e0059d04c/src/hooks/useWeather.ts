import { useState, useEffect, useCallback } from 'react';
import { WeatherApiResponse } from '../types/weather';
import { fetchWeatherData } from '../api/weather';

export const useWeather = (defaultCity: string) => {
  const [data, setData] = useState<WeatherApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [city, setCity] = useState<string>(defaultCity);

  const fetchWeather = useCallback(async (location: string) => {
    setLoading(true);
    setError(null);
    try {
      const weatherData = await fetchWeatherData(location);
      setData(weatherData);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWeather(city);
  }, [city, fetchWeather]);
  
  const handleSearch = (newCity: string) => {
    if (newCity.toLowerCase() === city.toLowerCase()) return;
    setCity(newCity);
  };

  return { data, loading, error, handleSearch, city };
};
