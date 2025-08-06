import React from 'react';
import { ForecastData } from '../types/weather';
import WeatherIcon from './WeatherIcon';

interface ForecastCardProps {
  data: ForecastData;
}

const ForecastCard: React.FC<ForecastCardProps> = ({ data }) => {
  const getDayOfWeek = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <div className="flex flex-col items-center justify-between p-4 bg-black/20 backdrop-blur-sm rounded-xl text-white border border-white/10 text-center flex-1 min-w-[100px] transition-transform duration-300 hover:scale-105 hover:bg-black/30">
      <p className="font-semibold text-lg">{getDayOfWeek(data.dt)}</p>
      <div className="my-2">
        <WeatherIcon condition={data.condition} className="w-12 h-12 text-gray-200" />
      </div>
      <div className="flex gap-2 text-md">
        <p className="font-medium">{Math.round(data.temp_max)}°</p>
        <p className="font-medium text-gray-400">{Math.round(data.temp_min)}°</p>
      </div>
    </div>
  );
};

export default ForecastCard;
