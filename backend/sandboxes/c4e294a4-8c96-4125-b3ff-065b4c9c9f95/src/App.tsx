import React, { useState, useEffect, useCallback, FormEvent, FC, ReactNode } from 'react';

// TYPE DEFINITIONS
interface CurrentWeather {
  city: string;
  country: string;
  temperature: number;
  description: string;
  icon: WeatherIconType;
  humidity: number;
  windSpeed: number;
  feelsLike: number;
}

interface ForecastDay {
  dayOfWeek: string;
  highTemp: number;
  lowTemp: number;
  icon: WeatherIconType;
}

interface WeatherData {
  current: CurrentWeather;
  forecast: ForecastDay[];
}

type WeatherIconType = 'sunny' | 'cloudy' | 'partly-cloudy' | 'rain' | 'storm' | 'snow';

// MOCK API & DATA
const mockWeatherData: Record<string, WeatherData> = {
  london: {
    current: {
      city: 'London',
      country: 'UK',
      temperature: 15,
      description: 'Partly Cloudy',
      icon: 'partly-cloudy',
      humidity: 77,
      windSpeed: 10,
      feelsLike: 14,
    },
    forecast: [
      { dayOfWeek: 'Tue', highTemp: 18, lowTemp: 12, icon: 'rain' },
      { dayOfWeek: 'Wed', highTemp: 20, lowTemp: 14, icon: 'sunny' },
      { dayOfWeek: 'Thu', highTemp: 19, lowTemp: 13, icon: 'cloudy' },
      { dayOfWeek: 'Fri', highTemp: 17, lowTemp: 11, icon: 'rain' },
      { dayOfWeek: 'Sat', highTemp: 21, lowTemp: 15, icon: 'sunny' },
    ],
  },
  tokyo: {
    current: {
      city: 'Tokyo',
      country: 'Japan',
      temperature: 28,
      description: 'Sunny',
      icon: 'sunny',
      humidity: 65,
      windSpeed: 5,
      feelsLike: 30,
    },
    forecast: [
      { dayOfWeek: 'Tue', highTemp: 30, lowTemp: 24, icon: 'sunny' },
      { dayOfWeek: 'Wed', highTemp: 29, lowTemp: 23, icon: 'partly-cloudy' },
      { dayOfWeek: 'Thu', highTemp: 27, lowTemp: 22, icon: 'rain' },
      { dayOfWeek: 'Fri', highTemp: 28, lowTemp: 21, icon: 'storm' },
      { dayOfWeek: 'Sat', highTemp: 31, lowTemp: 25, icon: 'sunny' },
    ],
  },
  'new york': {
    current: {
      city: 'New York',
      country: 'USA',
      temperature: 22,
      description: 'Thunderstorm',
      icon: 'storm',
      humidity: 88,
      windSpeed: 15,
      feelsLike: 22,
    },
    forecast: [
      { dayOfWeek: 'Tue', highTemp: 25, lowTemp: 18, icon: 'partly-cloudy' },
      { dayOfWeek: 'Wed', highTemp: 26, lowTemp: 20, icon: 'rain' },
      { dayOfWeek: 'Thu', highTemp: 28, lowTemp: 21, icon: 'sunny' },
      { dayOfWeek: 'Fri', highTemp: 27, lowTemp: 19, icon: 'cloudy' },
      { dayOfWeek: 'Sat', highTemp: 24, lowTemp: 17, icon: 'storm' },
    ],
  },
};

const fetchWeatherForCity = (city: string): Promise<WeatherData> => {
  console.log(`Fetching weather for ${city}...`);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = mockWeatherData[city.toLowerCase()];
      if (data) {
        resolve(data);
      } else {
        reject(new Error(`Weather data not found for ${city}. Try "London", "Tokyo", or "New York".`));
      }
    }, 1000);
  });
};

// --- UI COMPONENTS ---

// ICONS
const WeatherIcon: FC<{ type: WeatherIconType; className?: string }> = ({ type, className = 'w-16 h-16' }) => {
  const icons: Record<WeatherIconType, ReactNode> = {
    sunny: <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>,
    cloudy: <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>,
    'partly-cloudy': <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>,
    rain: <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="16" y1="13" x2="16" y2="21"></line><line x1="8" y1="13" x2="8" y2="21"></line><line x1="12" y1="15" x2="12" y2="23"></line><path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"></path></svg>,
    storm: <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16.82c.44 1.14.73 2.3.82 3.46"></path><path d="m2 8.82 1.5-2.82"></path><path d="M12.83 2.18 11.5 5"></path><path d="M18 4h-2.83"></path><path d="M6 4H4"></path><path d="M22 12h-2"></path><path d="M4 12H2"></path><path d="m20 7-1.5-1.5"></path><path d="m4 17 1.5 1.5"></path><path d="M21.18 19.18 19 17"></path><path d="M5.18 6.18 3 4"></path><path d="M16 14.3a4 4 0 0 0-4.8 5.2 4 4 0 0 0-3.2 2.5 4 4 0 0 0 4.8-5.2 4 4 0 0 0 3.2-2.5z"></path><path d="M9.09 20.81a4 4 0 1 0 5.82-5.62"></path><path d="m13 10-1 4 4-2-1-4"></path></svg>,
    snow: <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25"></path><line x1="8" y1="16" x2="8" y2="16"></line><line x1="8" y1="20" x2="8" y2="20"></line><line x1="12" y1="18" x2="12" y2="18"></line><line x1="12" y1="22" x2="12" y2="22"></line><line x1="16" y1="16" x2="16" y2="16"></line><line x1="16" y1="20" x2="16" y2="20"></line></svg>,
  };
  return icons[type] || null;
};

const Card: FC<{ children: ReactNode; className?: string }> = ({ children, className }) => (
  <div className={`bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-slate-700/50 ${className}`}>
    {children}
  </div>
);

const LoadingSpinner: FC = () => (
  <div className="flex justify-center items-center p-10" role="status">
    <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-sky-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <span className="sr-only">Loading...</span>
  </div>
);

const ErrorDisplay: FC<{ message: string }> = ({ message }) => (
  <div className="bg-red-900/50 text-red-200 p-4 rounded-lg border border-red-700/50 text-center" role="alert">
    <p className="font-bold">Error</p>
    <p>{message}</p>
  </div>
);

interface SearchBarProps {
  onSearch: (city: string) => void;
  isSearching: boolean;
}

const SearchBar: FC<SearchBarProps> = ({ onSearch, isSearching }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-8 w-full max-w-md mx-auto">
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a city..."
        className="w-full px-4 py-3 bg-slate-800/70 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all duration-300"
        aria-label="Search for a city's weather"
        disabled={isSearching}
      />
      <button
        type="submit"
        className="bg-sky-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-300"
        disabled={isSearching}
        aria-label="Submit search"
      >
        {isSearching ? '...' : 'Go'}
      </button>
    </form>
  );
};

interface CurrentWeatherCardProps {
  data: CurrentWeather;
}

const CurrentWeatherCard: FC<CurrentWeatherCardProps> = ({ data }) => (
  <Card className="w-full">
    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-6">
        <div className="text-sky-300">
          <WeatherIcon type={data.icon} className="w-24 h-24" />
        </div>
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-white">{data.temperature}°C</h2>
          <p className="text-xl text-slate-300">{data.description}</p>
          <p className="text-slate-400 mt-1">{data.city}, {data.country}</p>
        </div>
      </div>
      <div className="w-full md:w-auto bg-slate-900/50 p-4 rounded-lg grid grid-cols-3 md:grid-cols-1 gap-4 text-center">
        <div className="text-sm">
            <p className="font-semibold text-slate-300">Feels Like</p>
            <p className="text-lg text-white">{data.feelsLike}°C</p>
        </div>
        <div className="text-sm">
            <p className="font-semibold text-slate-300">Humidity</p>
            <p className="text-lg text-white">{data.humidity}%</p>
        </div>
        <div className="text-sm">
            <p className="font-semibold text-slate-300">Wind</p>
            <p className="text-lg text-white">{data.windSpeed} kph</p>
        </div>
      </div>
    </div>
  </Card>
);

interface ForecastCardProps {
    day: ForecastDay
}

const ForecastCard: FC<ForecastCardProps> = ({ day }) => (
    <div className="flex flex-col items-center gap-2 bg-slate-800/50 p-4 rounded-lg flex-1 min-w-[100px] transition-transform duration-300 hover:scale-105 hover:bg-slate-800">
        <p className="font-bold text-lg text-slate-300">{day.dayOfWeek}</p>
        <div className="text-sky-400">
            <WeatherIcon type={day.icon} className="w-12 h-12"/>
        </div>
        <div className="text-center">
            <p className="text-white font-semibold">{day.highTemp}°</p>
            <p className="text-slate-400">{day.lowTemp}°</p>
        </div>
    </div>
);

interface WeatherDashboardProps {
  weatherData: WeatherData | null;
  loading: boolean;
  error: string | null;
}

const WeatherDashboard: FC<WeatherDashboardProps> = ({ weatherData, loading, error }) => {
  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorDisplay message={error} />;
  }

  if (!weatherData) {
    return (
      <div className="text-center p-10 text-slate-400">
        <h2 className="text-2xl font-semibold mb-2">Welcome to Weather Dash</h2>
        <p>Search for a city to get the latest weather forecast.</p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-8 animate-fade-in">
      <CurrentWeatherCard data={weatherData.current} />
      <Card>
          <h3 className="text-2xl font-bold text-white mb-4">5-Day Forecast</h3>
          <div className="flex flex-wrap gap-4 justify-between">
              {weatherData.forecast.map(day => <ForecastCard key={day.dayOfWeek} day={day} />)}
          </div>
      </Card>
    </div>
  );
};

// --- MAIN APP COMPONENT ---

const App: FC = () => {
  const [city, setCity] = useState<string>('London');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback((searchedCity: string) => {
    if(searchedCity.toLowerCase() !== city.toLowerCase()) {
        setCity(searchedCity);
        setWeatherData(null); // Clear old data immediately
    }
  }, [city]);

  useEffect(() => {
    const loadWeatherData = async () => {
      if (!city) return;
      setLoading(true);
      setError(null);
      try {
        const data = await fetchWeatherForCity(city);
        setWeatherData(data);
      } catch (err) {
        if (err instanceof Error) {
            setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    loadWeatherData();
  }, [city]);

  return (
    <main className="bg-slate-900 min-h-screen w-full flex flex-col items-center p-4 sm:p-6 lg:p-8 text-white font-sans">
        <div className="w-full max-w-4xl">
            <header className="text-center mb-8">
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
                    Weather Dashboard
                </h1>
            </header>

            <SearchBar onSearch={handleSearch} isSearching={loading} />

            <WeatherDashboard weatherData={weatherData} loading={loading} error={error} />
            
            <footer className="text-center mt-12 text-slate-500 text-sm">
                <p>Built with React, TypeScript, and Tailwind CSS.</p>
                <p>Weather data is mocked for demonstration purposes.</p>
            </footer>
        </div>
    </main>
  );
};

export default App;
