export interface CurrentWeatherData {
  name: string;
  country: string;
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  humidity: number;
  wind_speed: number;
  description: string;
  condition: string; // e.g., "Clear", "Clouds", "Rain"
  dt: number;
}

export interface ForecastData {
  dt: number;
  temp_min: number;
  temp_max: number;
  condition: string;
}

export interface WeatherApiResponse {
  current: CurrentWeatherData;
  forecast: ForecastData[];
}
