import React from 'react';
import { UpArrowIcon, DownArrowIcon } from './Icons';

interface StatsCardProps {
  title: string;
  value: string;
  change: number;
  IconComponent: React.ElementType;
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, IconComponent }) => {
  const isPositive = change >= 0;
  const changeColor = isPositive ? 'text-green-400' : 'text-red-400';
  const ChangeIcon = isPositive ? UpArrowIcon : DownArrowIcon;

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg flex items-center space-x-6 transition-transform transform hover:-translate-y-1">
      <div className="p-3 bg-gray-700 rounded-lg">
        <IconComponent />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-400">{title}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
        <div className={`flex items-center text-sm ${changeColor}`}>
          <ChangeIcon className="w-4 h-4 mr-1" />
          <span>{Math.abs(change)}% vs last month</span>
        </div>
      </div>
    </div>
  );
};