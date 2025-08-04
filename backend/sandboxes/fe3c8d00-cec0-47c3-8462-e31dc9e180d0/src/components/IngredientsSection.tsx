import React from 'react';

const IngredientsSection = () => {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Powerful Ingredients</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Hyaluronic Acid</h3>
            <p className="text-gray-500">Deeply hydrates and plumps the skin, reducing the appearance of fine lines and wrinkles.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Vitamin C</h3>
            <p className="text-gray-500">A potent antioxidant that brightens the skin, protects against environmental damage, and boosts collagen production.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Retinol</h3>
            <p className="text-gray-500">Stimulates cell turnover, improves skin texture, and reduces the appearance of wrinkles and age spots.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IngredientsSection;
