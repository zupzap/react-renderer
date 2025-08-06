import React from 'react';

const ProductDetails: React.FC = () => {
  return (
    <section className="mb-8">
      <h2 className="text-2xl font-semibold mb-4">Product Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img
            src="https://via.placeholder.com/400x300"
            alt="Luxury Anti-Aging Serum"
            className="rounded-lg shadow-md"
          />
        </div>
        <div>
          <p className="text-gray-700 mb-4">
            Our luxury anti-aging serum is meticulously crafted with the finest ingredients to rejuvenate and revitalize your skin.
            Experience the transformative power of radiant, youthful skin.
          </p>
          <h3 className="text-xl font-semibold mb-2">Key Ingredients:</h3>
          <ul className="list-disc list-inside text-gray-700">
            <li>Hyaluronic Acid</li>
            <li>Vitamin C</li>
            <li>Retinol</li>
            <li>Peptides</li>
            <li>Green Tea Extract</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
