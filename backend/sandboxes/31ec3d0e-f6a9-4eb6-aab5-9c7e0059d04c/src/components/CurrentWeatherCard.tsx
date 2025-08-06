import React from 'react';
import { CurrentWeatherData } from '../types/weather';
import WeatherIcon from './WeatherIcon';
import InfoPill from './InfoPill';
import { Thermometer, Wind, Droplets } from 'lucide-react';

interface CurrentWeatherCardProps {
  data: CurrentWeatherData;
}

const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({ data }) => {
  return (
    <section aria-labelledby="current-weather-heading" className="bg-black/20 backdrop-blur-md rounded-xl p-6 md:p-8 text-white border border-white/20 shadow-lg">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h1 id="current-weather-heading" className="text-4xl md:text-5xl font-bold">{data.name}, {data.country}</h1>
          <p className="text-gray-300 capitalize text-lg mt-1">{data.description}</p>
          <div className="mt-4 text-7xl md:text-8xl font-thin flex items-start justify-center md:justify-start">
            {Math.round(data.temp)}
            <span className="text-4xl font-normal mt-2">°C</span>
          </div>
        </div>
        
        <div className="flex-shrink-0">
          <WeatherIcon condition={data.condition} className="w-32 h-32 md:w-48 md:h-48 text-yellow-300 drop-shadow-lg" />
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <InfoPill
          icon={<Thermometer className="w-6 h-6" aria-hidden="true" />}
          label="Feels Like"
          value={`${Math.round(data.feels_like)}°C`}
        />
        <InfoPill
          icon={<Droplets className="w-6 h-6" aria-hidden="true" />}
          label="Humidity"
          value={`${data.humidity}%`}
        />
        <InfoPill
          icon={<Wind className="w-6 h-6" aria-hidden="true" />}
          label="Wind Speed"
          value={`${data.wind_speed.toFixed(1)} km/h`}
        />
      </div>
    </section>
  );
};

export default CurrentWeatherCard;
