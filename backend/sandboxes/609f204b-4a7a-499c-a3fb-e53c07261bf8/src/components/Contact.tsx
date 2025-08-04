import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 px-6 md:px-24 lg:px-32">
      <motion.div
        className="container mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75 }}
      >
        <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
          Feel free to reach out to me through the following:
        </p>
        <ul className="list-none">
          <li>Email: <a href="mailto:your.email@example.com" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-500">your.email@example.com</a></li>
          <li>LinkedIn: <a href="#" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-500">linkedin.com/in/yourprofile</a></li>
          <li>GitHub: <a href="#" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-500">github.com/yourusername</a></li>
        </ul>
      </motion.div>
    </section>
  );
};

export default Contact;
