import React from 'react';
import { Hashtag } from '../types';

interface HashtagAnalysisProps {
  hashtags: Hashtag[];
}

export const HashtagAnalysis: React.FC<HashtagAnalysisProps> = ({ hashtags }) => {
  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
      <h3 className="text-lg font-semibold text-white mb-4">Top Hashtags</h3>
      <div className="flex flex-wrap gap-2">
        {hashtags.map((hashtag) => (
          <div 
            key={hashtag.tag} 
            className="bg-blue-900/50 text-blue-300 text-sm font-medium px-3 py-1 rounded-full cursor-default"
            aria-label={`Hashtag ${hashtag.tag} with ${hashtag.mentions} mentions`}
          >
            {hashtag.tag} <span className="font-normal text-gray-400 ml-1">({hashtag.mentions})</span>
          </div>
        ))}
      </div>
    </div>
  );
};