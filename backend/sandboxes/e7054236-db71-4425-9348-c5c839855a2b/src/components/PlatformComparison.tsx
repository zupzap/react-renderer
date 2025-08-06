import React from 'react';
import { PlatformPerformance } from '../types';

interface PlatformComparisonProps {
  platforms: PlatformPerformance[];
}

export const PlatformComparison: React.FC<PlatformComparisonProps> = ({ platforms }) => {
  const totalFollowers = platforms.reduce((acc, p) => acc + p.followers, 0);

  const platformColors: { [key: string]: string } = {
    Instagram: 'bg-pink-500',
    Twitter: 'bg-sky-500',
    Facebook: 'bg-blue-600',
    LinkedIn: 'bg-indigo-500',
  };

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
      <h3 className="text-lg font-semibold text-white mb-4">Followers by Platform</h3>
      <div className="space-y-4">
        {platforms.map((platform) => {
          const percentage = totalFollowers > 0 ? (platform.followers / totalFollowers) * 100 : 0;
          return (
            <div key={platform.name}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-300">{platform.name}</span>
                <span className="text-sm font-bold text-white">{platform.followers.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2.5">
                <div 
                  className={`${platformColors[platform.name]} h-2.5 rounded-full`}
                  style={{ width: `${percentage}%` }}
                  role="progressbar"
                  aria-valuenow={percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${platform.name} followers percentage`}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};