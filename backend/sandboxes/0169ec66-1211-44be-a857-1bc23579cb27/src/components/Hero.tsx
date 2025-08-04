import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="py-12 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Hello, I'm [Your Name]</h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400">I'm a passionate web developer.</p>
      </motion.div>
    </section>
  );
};

export default Hero;
