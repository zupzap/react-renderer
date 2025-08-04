import React from 'react';

const SubscriptionSection = () => {
  return (
    <section className="bg-gray-100 py-16">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Subscribe & Save</h2>
        <p className="text-xl text-gray-600 mb-4">Get your serum delivered automatically and save 20%!</p>
        <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
          Subscribe Now
        </button>
      </div>
    </section>
  );
};

export default SubscriptionSection;
