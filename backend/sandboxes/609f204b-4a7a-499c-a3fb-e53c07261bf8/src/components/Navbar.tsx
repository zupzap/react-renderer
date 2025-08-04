import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 w-full z-10 ${isScrolled ? 'bg-gray-50 dark:bg-gray-900 shadow-md' : 'bg-transparent'} transition-colors duration-300`}
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto py-4 px-6 md:px-24 lg:px-32 flex items-center justify-between">
        <a href="#" className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">Your Logo</a>
        <ul className="flex space-x-6">
          <li><a href="#home" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">Home</a></li>
          <li><a href="#about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">About</a></li>
          <li><a href="#projects" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">Projects</a></li>
          <li><a href="#contact" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">Contact</a></li>
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;
