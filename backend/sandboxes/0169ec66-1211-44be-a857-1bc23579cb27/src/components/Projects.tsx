import React from 'react';
import { motion } from 'framer-motion';

const Projects: React.FC = () => {
  const projects = [
    {
      id: 1,
      name: 'Project 1',
      description: 'Description of project 1.',
      imageUrl: 'https://via.placeholder.com/400x300',
    },
    {
      id: 2,
      name: 'Project 2',
      description: 'Description of project 2.',
      imageUrl: 'https://via.placeholder.com/400x300',
    },
  ];

  return (
    <section className="py-12 md:py-24">
      <h2 className="text-3xl md:text-4xl font-semibold mb-4 text-center">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="rounded-lg shadow-md overflow-hidden"
          >
            <img src={project.imageUrl} alt={project.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
              <p className="text-gray-600 dark:text-gray-400">{project.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
