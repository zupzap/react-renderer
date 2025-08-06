import React from 'react';

const BeforeAfter: React.FC = () => {
  return (
    <section className="mb-8">
      <h2 className="text-2xl font-semibold mb-4">Before & After Results</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img
            src="https://via.placeholder.com/400x300"
            alt="Before Transformation"
            className="rounded-lg shadow-md"
          />
          <p className="text-center text-gray-700 mt-2">Before</p>
        </div>
        <div>
          <img
            src="https://via.placeholder.com/400x300"
            alt="After Transformation"
            className="rounded-lg shadow-md"
          />
          <p className="text-center text-gray-700 mt-2">After</p>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
