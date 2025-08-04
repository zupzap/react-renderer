import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="py-20 px-6 md:px-24 lg:px-32 flex flex-col items-center justify-center min-h-screen">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.25 }}
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Hello, I'm <span className="text-indigo-600 dark:text-indigo-400">Your Name</span></h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8">I'm a passionate web developer.</p>
        <a href="#projects" className="bg-indigo-600 dark:bg-indigo-400 hover:bg-indigo-700 dark:hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-full transition duration-300">View My Work</a>
      </motion.div>
    </section>
  );
};

export default Hero;
