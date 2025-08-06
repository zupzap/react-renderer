import React from 'react';
import { useWeather } from '../hooks/useWeather';
import SearchBar from './SearchBar';
import CurrentWeatherCard from './CurrentWeatherCard';
import ForecastCard from './ForecastCard';
import LoadingSpinner from './LoadingSpinner';
import ErrorDisplay from './ErrorDisplay';

const WeatherDashboard: React.FC = () => {
  const { data, loading, error, handleSearch } = useWeather('London');

  return (
    <main className="container mx-auto p-4 md:p-8 max-w-4xl">
      <header className="mb-8">
        <SearchBar onSearch={handleSearch} isLoading={loading} />
      </header>

      <div className="min-h-[500px] flex items-center justify-center">
        {loading && <LoadingSpinner />}
        {error && !loading && <ErrorDisplay message={error} />}
        {data && !loading && !error && (
          <div className="w-full space-y-8 animate-fade-in">
            <CurrentWeatherCard data={data.current} />
            
            <section aria-labelledby="forecast-heading">
              <h2 id="forecast-heading" className="text-2xl font-bold text-white mb-4">5-Day Forecast</h2>
              <div className="flex flex-col sm:flex-row gap-4">
                {data.forecast.map((day) => (
                  <ForecastCard key={day.dt} data={day} />
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  );
};

export default WeatherDashboard;
