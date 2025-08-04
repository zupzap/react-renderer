import React, { useState } from 'react';

const App: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Hello React Sandbox!
        </h1>
        <div className="text-center mb-6">
          <p className="text-lg text-gray-600 mb-4">
            You clicked <span className="font-semibold text-indigo-600">{count}</span> times
          </p>
          <button 
            onClick={() => setCount(count + 1)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200"
          >
            Click me
          </button>
        </div>
        <div className="border-t pt-6">
          <p className="text-sm text-gray-500 text-center">
            Edit this code in the editor to see changes!
          </p>
          <p className="text-xs text-gray-400 text-center mt-2">
            ✨ Tailwind CSS is ready to use
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;