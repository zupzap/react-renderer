import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 px-6 md:px-24 lg:px-32">
      <motion.div
        className="container mx-auto"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.75 }}
      >
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          I am a web developer with a passion for creating beautiful and functional websites. I have experience with React, Node.js, and other modern web technologies. I am always learning and looking for new challenges.
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-4">
          My skills include: HTML, CSS, JavaScript, TypeScript, React, Tailwind CSS, Node.js, Express, and more.
        </p>
      </motion.div>
    </section>
  );
};

export default About;
