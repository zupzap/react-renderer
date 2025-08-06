import React from 'react';

const Guarantee: React.FC = () => {
  return (
    <section>
      <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
        <strong className="font-bold">30-Day Money-Back Guarantee!</strong>
        <span className="block sm:inline">We're confident you'll love our serum. If you're not satisfied, get your money back.</span>
      </div>
    </section>
  );
};

export default Guarantee;
