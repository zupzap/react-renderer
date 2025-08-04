import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section className="py-12 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="text-center"
      >
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">Contact Me</h2>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400">Email: your.email@example.com</p>
      </motion.div>
    </section>
  );
};

export default Contact;
