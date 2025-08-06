import React, { useState } from 'react';
import { Plus, Minus, Home, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(prev => prev + 1);
  };

  const handleDecrement = () => {
    setCount(prev => prev - 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Home className="w-6 h-6 text-indigo-600" />
          <h1 className="text-3xl font-bold text-gray-800">
            React Sandbox
          </h1>
        </div>
        <div className="text-center mb-6">
          <p className="text-lg text-gray-600 mb-4">
            Count: <span className="font-semibold text-indigo-600">{count}</span>
          </p>
          <div className="flex items-center justify-center gap-4">
            <button 
              onClick={handleDecrement}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
              aria-label="Decrease count"
            >
              <Minus className="w-4 h-4" />
              Decrease
            </button>
            <button 
              onClick={handleIncrement}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
              aria-label="Increase count"
            >
              <Plus className="w-4 h-4" />
              Increase
            </button>
          </div>
        </div>
        <div className="border-t pt-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <p className="text-sm text-gray-500 text-center">
              Edit this code in the editor to see changes!
            </p>
          </div>
          <p className="text-xs text-gray-400 text-center">
            ✨ Tailwind CSS & Lucide Icons ready to use
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;