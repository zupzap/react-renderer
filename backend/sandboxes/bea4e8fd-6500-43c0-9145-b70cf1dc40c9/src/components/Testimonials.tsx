import React from 'react';

const Testimonials: React.FC = () => {
  return (
    <section className="mb-8">
      <h2 className="text-2xl font-semibold mb-4">Dermatologist Testimonials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-gray-700 italic mb-2">"I highly recommend this serum to my patients. It's a game-changer for anti-aging!"</p>
          <p className="text-gray-500 font-semibold">- Dr. Emily Carter, Dermatologist</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-gray-700 italic mb-2">"The results speak for themselves. This serum is a must-have in any skincare routine."</p>
          <p className="text-gray-500 font-semibold">- Dr. John Smith, Dermatologist</p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
