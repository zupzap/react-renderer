import React from 'react';

const ResultsSection = () => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Visible Results</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <img src="https://via.placeholder.com/400x300" alt="Before" className="rounded-lg shadow-md" />
            <p className="text-center mt-2 text-gray-600">Before</p>
          </div>
          <div>
            <img src="https://via.placeholder.com/400x300" alt="After" className="rounded-lg shadow-md" />
            <p className="text-center mt-2 text-gray-600">After</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
