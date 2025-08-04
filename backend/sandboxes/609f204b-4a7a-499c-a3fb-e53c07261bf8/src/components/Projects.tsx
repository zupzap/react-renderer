import React from 'react';
import { motion } from 'framer-motion';

const Projects: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: 'Project 1',
      description: 'A brief description of Project 1.',
      imageUrl: 'https://via.placeholder.com/400x300',
      link: '#',
    },
    {
      id: 2,
      title: 'Project 2',
      description: 'A brief description of Project 2.',
      imageUrl: 'https://via.placeholder.com/400x300',
      link: '#',
    },
    {
      id: 3,
      title: 'Project 3',
      description: 'A brief description of Project 3.',
      imageUrl: 'https://via.placeholder.com/400x300',
      link: '#',
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 md:px-24 lg:px-32">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-6">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{project.description}</p>
                <a href={project.link} className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-500 mt-4 block">Learn More</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
