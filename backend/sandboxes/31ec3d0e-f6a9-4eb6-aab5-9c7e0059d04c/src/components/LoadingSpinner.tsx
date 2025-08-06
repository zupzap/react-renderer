import React from 'react';
import { LoaderCircle } from 'lucide-react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-white" role="status" aria-live="polite">
      <LoaderCircle className="w-12 h-12 animate-spin text-blue-400" />
      <span className="mt-4 text-lg sr-only">Loading Weather Data...</span>
    </div>
  );
};

export default LoadingSpinner;
