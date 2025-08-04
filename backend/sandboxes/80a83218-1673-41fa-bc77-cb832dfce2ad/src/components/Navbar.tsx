import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md py-4">
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="text-xl font-bold text-gray-800">My Portfolio</div>
        <div className="space-x-4">
          <a href="#about" className="text-gray-600 hover:text-gray-800">About</a>
          <a href="#projects" className="text-gray-600 hover:text-gray-800">Projects</a>
          <a href="#contact" className="text-gray-600 hover:text-gray-800">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
