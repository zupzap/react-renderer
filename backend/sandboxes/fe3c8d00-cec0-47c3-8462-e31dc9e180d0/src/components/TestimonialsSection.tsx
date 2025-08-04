import React from 'react';

const TestimonialsSection = () => {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Dermatologist Testimonials</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="text-gray-500 italic">"This serum is a game-changer. I've seen remarkable improvements in my patients' skin."</p>
            <p className="font-semibold text-gray-700 mt-2">- Dr. Jane Doe, Dermatologist</p>
          </div>
          <div>
            <p className="text-gray-500 italic">"I highly recommend this serum to anyone looking to reduce wrinkles and improve skin texture."</p>
            <p className="font-semibold text-gray-700 mt-2">- Dr. John Smith, Dermatologist</p>
          </div>
          <div>
            <p className="text-gray-500 italic">"The best anti-aging serum I've ever used. My patients are thrilled with the results."</p>
            <p className="font-semibold text-gray-700 mt-2">- Dr. Emily White, Dermatologist</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
