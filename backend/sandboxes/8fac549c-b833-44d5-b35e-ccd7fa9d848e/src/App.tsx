import React, { useState, useEffect, useCallback, FormEvent } from 'react';
import { Sun, Cloud, CloudRain, CloudSnow, CloudLightning, Wind, Thermometer, MapPin, Droplets, Gauge, Search, AlertTriangle, LoaderCircle } from 'lucide-react';

// --- TYPE DEFINITIONS ---
type WeatherCondition = 'Sunny' | 'Partly Cloudy' | 'Cloudy' | 'Rain' | 'Snow' | 'Thunderstorm' | 'Windy';

interface CurrentWeather {
  city: string;
  country: string;
  temperature: number;
  condition: WeatherCondition;
  humidity: number;
  windSpeed: number;
  temp_high: number;
  temp_low: number;
}

interface ForecastDay {
  day: string;
  temp_high: number;
  temp_low: number;
  condition: WeatherCondition;
}

interface WeatherData {
  current: CurrentWeather;
  forecast: ForecastDay[];
}

// --- MOCK API & DATA ---
const mockData: { [key: string]: WeatherData } = {
  'new york': {
    current: { city: 'New York', country: 'USA', temperature: 18, condition: 'Partly Cloudy', humidity: 55, windSpeed: 15, temp_high: 20, temp_low: 14 },
    forecast: [
      { day: 'Tue', temp_high: 22, temp_low: 15, condition: 'Sunny' },
      { day: 'Wed', temp_high: 21, temp_low: 16, condition: 'Partly Cloudy' },
      { day: 'Thu', temp_high: 19, temp_low: 14, condition: 'Rain' },
      { day: 'Fri', temp_high: 23, temp_low: 17, condition: 'Sunny' },
      { day: 'Sat', temp_high: 17, temp_low: 12, condition: 'Thunderstorm' },
    ],
  },
  'london': {
    current: { city: 'London', country: 'UK', temperature: 14, condition: 'Rain', humidity: 82, windSpeed: 22, temp_high: 16, temp_low: 11 },
    forecast: [
      { day: 'Tue', temp_high: 15, temp_low: 10, condition: 'Rain' },
      { day: 'Wed', temp_high: 17, temp_low: 12, condition: 'Cloudy' },
      { day: 'Thu', temp_high: 16, temp_low: 11, condition: 'Partly Cloudy' },
      { day: 'Fri', temp_high: 14, temp_low: 9, condition: 'Rain' },
      { day: 'Sat', temp_high: 18, temp_low: 13, condition: 'Partly Cloudy' },
    ],
  },
  'tokyo': {
    current: { city: 'Tokyo', country: 'Japan', temperature: 24, condition: 'Sunny', humidity: 65, windSpeed: 10, temp_high: 26, temp_low: 20 },
    forecast: [
      { day: 'Tue', temp_high: 27, temp_low: 21, condition: 'Sunny' },
      { day: 'Wed', temp_high: 26, temp_low: 22, condition: 'Partly Cloudy' },
      { day: 'Thu', temp_high: 25, temp_low: 20, condition: 'Sunny' },
      { day: 'Fri', temp_high: 23, temp_low: 19, condition: 'Rain' },
      { day: 'Sat', temp_high: 22, temp_low: 18, condition: 'Thunderstorm' },
    ],
  },
    'sydney': {
    current: { city: 'Sydney', country: 'Australia', temperature: 22, condition: 'Windy', humidity: 50, windSpeed: 35, temp_high: 24, temp_low: 18 },
    forecast: [
      { day: 'Tue', temp_high: 23, temp_low: 17, condition: 'Windy' },
      { day: 'Wed', temp_high: 25, temp_low: 19, condition: 'Sunny' },
      { day: 'Thu', temp_high: 26, temp_low: 20, condition: 'Partly Cloudy' },
      { day: 'Fri', temp_high: 22, temp_low: 16, condition: 'Cloudy' },
      { day: 'Sat', temp_high: 21, temp_low: 15, condition: 'Rain' },
    ],
  },
};

const fetchMockWeatherData = (city: string): Promise<WeatherData> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const normalizedCity = city.toLowerCase();
      if (normalizedCity === 'error') {
        reject(new Error('Failed to fetch weather data. Please try again.'));
      } else if (mockData[normalizedCity]) {
        resolve(mockData[normalizedCity]);
      } else {
        reject(new Error(`City not found: ${city}. Try 'London' or 'New York'.`));
      }
    }, 1000);
  });
};

// --- REUSABLE COMPONENTS ---

interface WeatherIconProps {
  condition: WeatherCondition;
  className?: string;
}

const WeatherIcon: React.FC<WeatherIconProps> = ({ condition, className = 'w-16 h-16' }) => {
  const iconProps = { className, 'aria-label': `${condition} icon` };
  switch (condition) {
    case 'Sunny': return <Sun {...iconProps} color="#FFC700" />;
    case 'Partly Cloudy': return <CloudSun {...iconProps} color="#FFC700" />;
    case 'Cloudy': return <Cloud {...iconProps} color="#A0AEC0" />;
    case 'Rain': return <CloudRain {...iconProps} color="#4299E1" />;
    case 'Snow': return <CloudSnow {...iconProps} color="#BEE3F8" />;
    case 'Thunderstorm': return <CloudLightning {...iconProps} color="#ECC94B" />;
    case 'Windy': return <Wind {...iconProps} color="#718096" />;
    default: return <Thermometer {...iconProps} />;
  }
};

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-64 text-slate-400" role="status">
    <LoaderCircle className="w-12 h-12 animate-spin mb-4" />
    <p className="text-lg">Fetching weather data...</p>
  </div>
);

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => (
  <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg relative my-4 text-center" role="alert">
    <div className="flex items-center justify-center">
        <AlertTriangle className="w-6 h-6 mr-2" />
        <span className="block sm:inline">{message}</span>
    </div>
  </div>
);

interface SearchBarProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto mb-8">
      <div className="relative">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a city..."
          className="w-full p-4 pr-12 text-white bg-white/10 rounded-full border-2 border-transparent focus:border-blue-400 focus:bg-white/20 focus:outline-none backdrop-blur-sm transition-colors duration-300"
          aria-label="Search for a city"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full text-white/70 hover:bg-white/20 hover:text-white transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Search"
          disabled={isLoading}
        >
          <Search className="w-6 h-6" />
        </button>
      </div>
    </form>
  );
};

interface CurrentWeatherCardProps {
  data: CurrentWeather;
}

const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({ data }) => (
  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-lg text-white w-full max-w-xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
    <div className="flex flex-col items-center md:items-start text-center md:text-left">
      <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-2">
        <MapPin className="w-8 h-8" /> {data.city}, {data.country}
      </h2>
      <p className="text-6xl md:text-7xl font-light tracking-tighter my-2">{data.temperature}°C</p>
      <p className="text-xl text-slate-300 capitalize">{data.condition}</p>
      <p className="text-slate-300">H: {data.temp_high}° L: {data.temp_low}°</p>
    </div>
    <div className="flex flex-col items-center gap-6">
        <WeatherIcon condition={data.condition} className="w-24 h-24 md:w-32 md:h-32" />
        <div className="flex gap-4 md:gap-6 text-center">
            <div className="flex flex-col items-center">
                <Droplets className="w-6 h-6 text-blue-300 mb-1" />
                <p className="font-bold">{data.humidity}%</p>
                <p className="text-xs text-slate-400">Humidity</p>
            </div>
            <div className="flex flex-col items-center">
                <Wind className="w-6 h-6 text-slate-300 mb-1" />
                <p className="font-bold">{data.windSpeed} km/h</p>
                <p className="text-xs text-slate-400">Wind</p>
            </div>
        </div>
    </div>
  </div>
);

interface ForecastCardProps {
  data: ForecastDay;
}

const ForecastCard: React.FC<ForecastCardProps> = ({ data }) => (
  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 flex flex-col items-center gap-2 text-white text-center flex-1 min-w-[100px]">
    <p className="font-semibold text-lg">{data.day}</p>
    <WeatherIcon condition={data.condition} className="w-12 h-12 my-1" />
    <p className="text-xl font-medium">{data.temp_high}°</p>
    <p className="text-slate-400">{data.temp_low}°</p>
  </div>
);

// --- MAIN DASHBOARD COMPONENT ---

const WeatherDashboard: React.FC = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (city: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMockWeatherData(city);
      setWeatherData(data);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    handleSearch('London');
  }, [handleSearch]);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <header>
        <SearchBar onSearch={handleSearch} isLoading={loading} />
      </header>
      <main aria-live="polite">
        {loading && <LoadingSpinner />}
        {error && !loading && <ErrorMessage message={error} />}
        {weatherData && !loading && (
          <div className="flex flex-col gap-8">
            <CurrentWeatherCard data={weatherData.current} />
            <section aria-labelledby="forecast-heading">
              <h3 id="forecast-heading" className="text-2xl font-semibold text-white mb-4">5-Day Forecast</h3>
              <div className="flex flex-wrap gap-4 justify-center">
                {weatherData.forecast.map((day) => (
                  <ForecastCard key={day.day} data={day} />
                ))}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

// --- APP ENTRY POINT ---

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-slate-900 bg-gradient-to-br from-blue-900 via-slate-900 to-indigo-900 font-sans">
      <WeatherDashboard />
    </div>
  );
};

export default App;
