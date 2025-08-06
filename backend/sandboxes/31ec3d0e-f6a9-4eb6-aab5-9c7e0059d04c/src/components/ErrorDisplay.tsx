import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface ErrorDisplayProps {
  message: string;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-white bg-red-500/20 p-8 rounded-lg w-full max-w-md mx-auto" role="alert">
      <AlertTriangle className="w-12 h-12 text-red-400" aria-hidden="true" />
      <h2 className="mt-4 text-xl font-semibold">Oops! Something went wrong.</h2>
      <p className="mt-2 text-center text-red-300">{message}</p>
    </div>
  );
};

export default ErrorDisplay;
