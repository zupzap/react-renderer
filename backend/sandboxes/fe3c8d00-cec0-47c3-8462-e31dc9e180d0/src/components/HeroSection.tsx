import React from 'react';

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-br from-gray-100 to-white py-20">
      <div className="container mx-auto text-center">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">Unlock Ageless Beauty</h1>
        <p className="text-xl text-gray-600 mb-8">The ultimate anti-aging serum for radiant, youthful skin.</p>
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
