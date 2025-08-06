import React from 'react';
import WeatherDashboard from './components/WeatherDashboard';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 font-sans antialiased text-white">
      <WeatherDashboard />
    </div>
  );
};

export default App;
