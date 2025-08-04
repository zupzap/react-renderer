import React from 'react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      name: 'Project 1',
      description: 'A brief description of project 1.',
      imageUrl: 'https://via.placeholder.com/400x300',
      link: '#'
    },
    {
      id: 2,
      name: 'Project 2',
      description: 'A brief description of project 2.',
      imageUrl: 'https://via.placeholder.com/400x300',
      link: '#'
    },
    {
      id: 3,
      name: 'Project 3',
      description: 'A brief description of project 3.',
      imageUrl: 'https://via.placeholder.com/400x300',
      link: '#'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img src={project.imageUrl} alt={project.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{project.name}</h3>
                <p className="text-gray-700">{project.description}</p>
                <a href={project.link} className="mt-4 inline-block bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">View Project</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
