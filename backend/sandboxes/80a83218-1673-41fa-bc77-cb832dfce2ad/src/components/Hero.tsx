import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Hello, I'm John Doe</h1>
          <p className="text-xl text-gray-600 mb-8">I'm a software developer passionate about creating amazing web applications.</p>
          <a href="#contact" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Contact Me</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
