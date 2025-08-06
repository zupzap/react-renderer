import React, { useState, useEffect, FormEvent } from 'react';
import { Sun, Cloud, CloudRain, CloudSnow, CloudLightning, Haze, Wind, Droplets, ThermometerSun, Search, MapPin, Calendar, Clock, Loader2, AlertTriangle } from 'lucide-react';

// --- TYPE DEFINITIONS ---
interface CurrentWeather {
  location: string;
  temperature: number;
  description: string;
  main: string;
  humidity: number;
  windSpeed: number;
  feelsLike: number;
  date: string;
  time: string;
}

interface ForecastItem {
  day: string;
  temperature: number;
  main: string;
}

// --- MOCK API ---
const mockWeatherData: { [key: string]: { current: CurrentWeather; forecast: ForecastItem[] } } = {
  london: {
    current: {
      location: 'London, UK',
      temperature: 15,
      description: 'Partly cloudy',
      main: 'Clouds',
      humidity: 77,
      windSpeed: 10,
      feelsLike: 14,
      date: 'October 26',
      time: '14:30',
    },
    forecast: [
      { day: 'Tue', temperature: 16, main: 'Clouds' },
      { day: 'Wed', temperature: 14, main: 'Rain' },
      { day: 'Thu', temperature: 17, main: 'Clear' },
      { day: 'Fri', temperature: 15, main: 'Clouds' },
      { day: 'Sat', temperature: 13, main: 'Rain' },
    ],
  },
  tokyo: {
    current: {
      location: 'Tokyo, JP',
      temperature: 22,
      description: 'Clear sky',
      main: 'Clear',
      humidity: 60,
      windSpeed: 5,
      feelsLike: 23,
      date: 'October 26',
      time: '22:30',
    },
    forecast: [
      { day: 'Tue', temperature: 23, main: 'Clear' },
      { day: 'Wed', temperature: 21, main: 'Clear' },
      { day: 'Thu', temperature: 24, main: 'Clouds' },
      { day: 'Fri', temperature: 22, main: 'Rain' },
      { day: 'Sat', temperature: 20, main: 'Clouds' },
    ],
  },
  'new york': {
    current: {
      location: 'New York, US',
      temperature: 18,
      description: 'Light rain',
      main: 'Rain',
      humidity: 85,
      windSpeed: 15,
      feelsLike: 17,
      date: 'October 26',
      time: '09:30',
    },
    forecast: [
      { day: 'Tue', temperature: 19, main: 'Rain' },
      { day: 'Wed', temperature: 20, main: 'Clouds' },
      { day: 'Thu', temperature: 17, main: 'Rain' },
      { day: 'Fri', temperature: 21, main: 'Clear' },
      { day: 'Sat', temperature: 22, main: 'Clear' },
    ],
  },
  sydney: {
    current: {
      location: 'Sydney, AU',
      temperature: 25,
      description: 'Sunny',
      main: 'Clear',
      humidity: 50,
      windSpeed: 20,
      feelsLike: 25,
      date: 'October 27',
      time: '00:30',
    },
    forecast: [
      { day: 'Tue', temperature: 26, main: 'Clear' },
      { day: 'Wed', temperature: 24, main: 'Clear' },
      { day: 'Thu', temperature: 23, main: 'Clouds' },
      { day: 'Fri', temperature: 22, main: 'Rain' },
      { day: 'Sat', temperature: 25, main: 'Clear' },
    ],
  }
};

const fetchWeatherData = (city: string): Promise<{ current: CurrentWeather; forecast: ForecastItem[] }> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const normalizedCity = city.toLowerCase();
      if (normalizedCity === 'error') {
        reject(new Error('Could not find city. Please try another.'));
      } else if (mockWeatherData[normalizedCity]) {
        // Update date and time to be current
        const now = new Date();
        const updatedData = {
            ...mockWeatherData[normalizedCity],
            current: {
                ...mockWeatherData[normalizedCity].current,
                date: now.toLocaleDateString(undefined, { month: 'long', day: 'numeric' }),
                time: now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: false })
            }
        }
        resolve(updatedData);
      } else {
        reject(new Error('City not found. Try "London", "Tokyo", "New York", or "Sydney".'));
      }
    }, 1500);
  });
};

// --- UI COMPONENTS ---

const WeatherIcon: React.FC<{ condition: string; className?: string }> = ({ condition, className }) => {
  const iconProps = { className: className || 'w-16 h-16', 'aria-hidden': true };
  switch (condition.toLowerCase()) {
    case 'clear': return <Sun {...iconProps} />;
    case 'clouds': return <Cloud {...iconProps} />;
    case 'rain': return <CloudRain {...iconProps} />;
    case 'snow': return <CloudSnow {...iconProps} />;
    case 'thunderstorm': return <CloudLightning {...iconProps} />;
    case 'haze':
    case 'mist':
    case 'fog':
        return <Haze {...iconProps} />;
    default: return <Sun {...iconProps} />;
  }
};

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center text-white/80 p-8" role="status">
    <Loader2 className="w-12 h-12 animate-spin mb-4" />
    <p className="text-lg">Fetching weather data...</p>
  </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
  <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg relative text-center" role="alert">
    <AlertTriangle className="w-6 h-6 inline-block mr-2" />
    <span className="block sm:inline">{message}</span>
  </div>
);

interface SearchBarProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSearch(inputValue.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-md mx-auto">
      <input
        type="search"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Search for a city (e.g., London)"
        disabled={isLoading}
        className="w-full px-4 py-3 pr-12 text-white bg-white/10 rounded-full border-2 border-transparent focus:border-blue-400 focus:bg-white/20 focus:outline-none placeholder-white/50 transition-all duration-300"
        aria-label="Search for a city's weather"
      />
      <button
        type="submit"
        disabled={isLoading}
        className="absolute top-1/2 right-3 -translate-y-1/2 p-2 rounded-full text-white hover:bg-white/20 disabled:text-white/40 disabled:cursor-not-allowed transition-colors duration-300"
        aria-label={isLoading ? 'Searching...' : 'Search'}
      >
        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
      </button>
    </form>
  );
};

interface ForecastCardProps {
    item: ForecastItem;
}

const ForecastCard: React.FC<ForecastCardProps> = ({ item }) => (
    <div className="flex flex-col items-center justify-center p-4 bg-white/10 rounded-2xl space-y-2 text-center transform hover:-translate-y-1 transition-transform duration-300">
        <p className="font-medium text-white/90">{item.day}</p>
        <WeatherIcon condition={item.main} className="w-10 h-10 text-yellow-300" />
        <p className="text-xl font-bold">{item.temperature}°</p>
    </div>
);

interface WeatherCardProps {
    data: CurrentWeather;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ data }) => (
    <div className="w-full max-w-4xl mx-auto bg-white/10 backdrop-blur-md rounded-3xl p-6 md:p-8 text-white shadow-lg">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            {/* Left Side */}
            <div className="flex-1">
                <div className="flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-white/80" />
                    <h2 className="text-3xl font-bold tracking-wide">{data.location}</h2>
                </div>
                <div className="flex items-center gap-3 mt-2 text-white/80">
                    <Calendar className="w-5 h-5" /><span>{data.date}</span>
                    <Clock className="w-5 h-5" /><span>{data.time}</span>
                </div>
                <div className="mt-8">
                    <span className="text-8xl font-extrabold tracking-tighter">{data.temperature}°</span>
                    <span className="text-2xl font-medium align-top">C</span>
                </div>
            </div>

            {/* Right Side */}
            <div className="flex flex-col items-start md:items-end text-right w-full md:w-auto">
                <WeatherIcon condition={data.main} className="w-24 h-24 text-yellow-300" />
                <p className="text-2xl font-medium capitalize mt-2">{data.description}</p>
            </div>
        </div>

        {/* Bottom Details */}
        <div className="mt-8 pt-6 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="flex items-center justify-center gap-2">
                <ThermometerSun className="w-6 h-6 text-orange-300" />
                <div>
                    <p className="text-white/80">Feels Like</p>
                    <p className="text-xl font-semibold">{data.feelsLike}°C</p>
                </div>
            </div>
             <div className="flex items-center justify-center gap-2">
                <Droplets className="w-6 h-6 text-blue-300" />
                <div>
                    <p className="text-white/80">Humidity</p>
                    <p className="text-xl font-semibold">{data.humidity}%</p>
                </div>
            </div>
             <div className="flex items-center justify-center gap-2">
                <Wind className="w-6 h-6 text-gray-300" />
                <div>
                    <p className="text-white/80">Wind Speed</p>
                    <p className="text-xl font-semibold">{data.windSpeed} km/h</p>
                </div>
            </div>
        </div>
    </div>
);

// --- MAIN APP COMPONENT ---

const App: React.FC = () => {
  const [cityQuery, setCityQuery] = useState<string>('london');
  const [weatherData, setWeatherData] = useState<CurrentWeather | null>(null);
  const [forecastData, setForecastData] = useState<ForecastItem[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!cityQuery) return;

    const loadWeatherData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchWeatherData(cityQuery);
        setWeatherData(data.current);
        setForecastData(data.forecast);
      } catch (err) {
        if (err instanceof Error) {
            setError(err.message);
        }
        setWeatherData(null);
        setForecastData(null);
      } finally {
        setIsLoading(false);
      }
    };

    loadWeatherData();
  }, [cityQuery]);

  const handleSearch = (city: string) => {
    setCityQuery(city);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 text-white font-sans p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-2xl md:text-3xl font-bold tracking-wider">WeatherDash</h1>
                <SearchBar onSearch={handleSearch} isLoading={isLoading} />
            </header>

            <main>
                {isLoading && <LoadingSpinner />}
                {error && !isLoading && <ErrorDisplay message={error} />}
                {!isLoading && !error && weatherData && forecastData && (
                    <div className="animate-fade-in space-y-8">
                        <WeatherCard data={weatherData} />
                        <div>
                          <h3 className="text-2xl font-bold mb-4">5-Day Forecast</h3>
                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                              {forecastData.map((item, index) => (
                                  <ForecastCard key={index} item={item} />
                              ))}
                          </div>
                        </div>
                    </div>
                )}
                {!isLoading && !error && !weatherData && (
                    <div className="text-center py-20">
                        <h2 className="text-2xl font-semibold text-white/80">Welcome to WeatherDash</h2>
                        <p className="text-white/60 mt-2">Search for a city to get the latest weather forecast.</p>
                    </div>
                )}
            </main>
        </div>
    </div>
  );
};

export default App;
