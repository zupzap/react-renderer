import React from 'react';
import { Sun, Cloud, CloudRain, Snowflake, CloudLightning, CloudDrizzle, CloudSun, Haze, CloudFog } from 'lucide-react';

interface WeatherIconProps {
  condition: string;
  className?: string;
}

const WeatherIcon: React.FC<WeatherIconProps> = ({ condition, className = 'w-16 h-16' }) => {
  const iconProps = { className, 'aria-hidden': true };

  switch (condition?.toLowerCase()) {
    case 'clear':
      return <Sun {...iconProps} />;
    case 'clouds':
      return <Cloud {...iconProps} />;
    case 'rain':
      return <CloudRain {...iconProps} />;
    case 'snow':
      return <Snowflake {...iconProps} />;
    case 'thunderstorm':
      return <CloudLightning {...iconProps} />;
    case 'drizzle':
      return <CloudDrizzle {...iconProps} />;
    case 'mist':
    case 'haze':
    case 'fog':
      return <CloudFog {...iconProps} />;
    default:
      return <CloudSun {...iconProps} />;
  }
};

export default WeatherIcon;
