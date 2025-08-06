import { WeatherApiResponse } from '../types/weather';

const mockWeatherData: { [key: string]: WeatherApiResponse } = {
  london: {
    current: {
      name: 'London',
      country: 'GB',
      temp: 15,
      feels_like: 14,
      temp_min: 12,
      temp_max: 17,
      humidity: 75,
      wind_speed: 5.5,
      description: 'overcast clouds',
      condition: 'Clouds',
      dt: 1684949400,
    },
    forecast: [
      { dt: 1685035800, temp_min: 13, temp_max: 18, condition: 'Rain' },
      { dt: 1685122200, temp_min: 14, temp_max: 19, condition: 'Clouds' },
      { dt: 1685208600, temp_min: 15, temp_max: 20, condition: 'Clear' },
      { dt: 1685295000, temp_min: 16, temp_max: 22, condition: 'Clear' },
      { dt: 1685381400, temp_min: 14, temp_max: 21, condition: 'Rain' },
    ],
  },
  tokyo: {
    current: {
      name: 'Tokyo',
      country: 'JP',
      temp: 22,
      feels_like: 22,
      temp_min: 20,
      temp_max: 25,
      humidity: 60,
      wind_speed: 3.2,
      description: 'clear sky',
      condition: 'Clear',
      dt: 1684949400,
    },
    forecast: [
      { dt: 1685035800, temp_min: 21, temp_max: 26, condition: 'Clear' },
      { dt: 1685122200, temp_min: 22, temp_max: 27, condition: 'Clear' },
      { dt: 1685208600, temp_min: 23, temp_max: 28, condition: 'Clouds' },
      { dt: 1685295000, temp_min: 21, temp_max: 26, condition: 'Rain' },
      { dt: 1685381400, temp_min: 20, temp_max: 25, condition: 'Thunderstorm' },
    ],
  },
  'new york': {
    current: {
      name: 'New York',
      country: 'US',
      temp: 25,
      feels_like: 26,
      temp_min: 22,
      temp_max: 28,
      humidity: 55,
      wind_speed: 8.1,
      description: 'scattered clouds',
      condition: 'Clouds',
      dt: 1684949400,
    },
    forecast: [
      { dt: 1685035800, temp_min: 23, temp_max: 29, condition: 'Clouds' },
      { dt: 1685122200, temp_min: 24, temp_max: 30, condition: 'Thunderstorm' },
      { dt: 1685208600, temp_min: 22, temp_max: 28, condition: 'Rain' },
      { dt: 1685295000, temp_min: 21, temp_max: 27, condition: 'Clear' },
      { dt: 1685381400, temp_min: 23, temp_max: 29, condition: 'Clear' },
    ],
  },
};


export const fetchWeatherData = (city: string): Promise<WeatherApiResponse> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const cityData = mockWeatherData[city.toLowerCase().trim()];
      if (cityData) {
        resolve(cityData);
      } else {
        reject(new Error(`City not found: ${city}. Try 'London', 'Tokyo', or 'New York'.`));
      }
    }, 1000); // Simulate network delay
  });
};
