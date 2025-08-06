import React from 'react';

export const Spinner: React.FC = () => (
  <div
    className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-emerald-400"
    role="status"
    aria-live="polite"
    aria-label="Loading"
  >
    <span className="sr-only">Loading...</span>
  </div>
);