import React from 'react';
import { FollowerDataPoint } from '../types';

interface FollowerGrowthChartProps {
  data: FollowerDataPoint[];
}

export const FollowerGrowthChart: React.FC<FollowerGrowthChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return <p>No follower data available.</p>;
  }

  const maxValue = Math.max(...data.map(d => d.followers));
  const chartHeight = 200;
  const barWidth = 35;
  const barMargin = 15;
  const svgWidth = data.length * (barWidth + barMargin);

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
      <h3 className="text-lg font-semibold text-white mb-4">Follower Growth</h3>
      <div className="overflow-x-auto">
        <svg width={svgWidth} height={chartHeight + 40} aria-label="Follower Growth Chart">
          <g transform="translate(0, 10)">
            {data.map((d, i) => {
              const barHeight = (d.followers / maxValue) * chartHeight;
              const x = i * (barWidth + barMargin);
              const y = chartHeight - barHeight;
              return (
                <g key={d.month} className="cursor-pointer group">
                  <title>{`${d.month}: ${d.followers.toLocaleString()} followers`}</title>
                  <rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={barHeight}
                    fill="#3b82f6"
                    rx="4"
                    className="transition-all duration-300 group-hover:fill-blue-400"
                  />
                  <text x={x + barWidth / 2} y={chartHeight + 20} textAnchor="middle" className="fill-current text-gray-400 text-xs">
                    {d.month}
                  </text>
                   <text x={x + barWidth / 2} y={y - 8} textAnchor="middle" className="fill-current text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    {d.followers / 1000}k
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>
    </div>
  );
};