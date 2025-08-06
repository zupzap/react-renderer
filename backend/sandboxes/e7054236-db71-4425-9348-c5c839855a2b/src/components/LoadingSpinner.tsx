import React from 'react';

export const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center h-full w-full absolute inset-0 bg-gray-900 bg-opacity-75 z-50" role="status" aria-live="polite">
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
    <span className="sr-only">Loading...</span>
  </div>
);