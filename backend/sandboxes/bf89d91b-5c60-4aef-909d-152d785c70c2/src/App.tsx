// App.tsx
import React, { useState } from 'react';

// Define a type for the testimonial data
interface Testimonial {
  name: string;
  title: string;
  quote: string;
  image: string;
}

// Define a type for the subscription option data
interface SubscriptionOption {
  id: string;
  name: string;
  price: string;
  description: string;
  benefits: string[];
}

const App: React.FC = () => {
  const [selectedSubscription, setSelectedSubscription] = useState<string>('monthly');

  // Sample data for ingredients
  const ingredients = [
    { name: 'Hyaluronic Acid', description: 'Deeply hydrates and plumps skin, reducing the appearance of fine lines.' },
    { name: 'Retinol Complex', description: 'Boosts collagen production and accelerates cell turnover for smoother, firmer skin.' },
    { name: 'Vitamin C (Ascorbic Acid)', description: 'Brightens complexion, evens skin tone, and protects against environmental damage.' },
    { name: 'Peptide Blend', description: 'Supports skin elasticity and reduces the look of wrinkles.' },
    { name: 'Green Tea Extract', description: 'Powerful antioxidant that soothes skin and combats free radicals.' },
  ];

  // Sample data for dermatologist testimonials
  const testimonials: Testimonial[] = [
    {
      name: 'Dr. Eleanor Vance',
      title: 'Board-Certified Dermatologist',
      quote: 'I\'ve seen remarkable improvements in my patients\' skin elasticity and radiance after incorporating "Aethel" into their routine. The blend of active ingredients is truly innovative.',
      image: 'https://placehold.co/100x100/A78BFA/ffffff?text=Dr.E', // Placeholder image
    },
    {
      name: 'Dr. Marcus Thorne',
      title: 'Cosmetic Dermatologist',
      quote: 'The "Aethel" serum delivers visible results. Its formulation is gentle yet highly effective, making it suitable for even sensitive skin types seeking advanced anti-aging benefits.',
      image: 'https://placehold.co/100x100/6B7280/ffffff?text=Dr.M', // Placeholder image
    },
  ];

  // Sample data for subscription options
  const subscriptionOptions: SubscriptionOption[] = [
    {
      id: 'monthly',
      name: 'Monthly Delivery',
      price: '$120/month',
      description: 'Convenient monthly refills, ensuring you never run out.',
      benefits: ['15% Savings', 'Cancel Anytime', 'Priority Support'],
    },
    {
      id: 'quarterly',
      name: 'Quarterly Delivery',
      price: '$330/quarter',
      description: 'Stock up and save more with a three-month supply.',
      benefits: ['20% Savings', 'Free Shipping', 'Exclusive Content'],
    },
  ];

  return (
    <div className="font-inter antialiased bg-gradient-to-br from-purple-50 to-indigo-100 min-h-screen text-gray-800">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-700 to-indigo-800 text-white py-20 md:py-32 overflow-hidden rounded-b-3xl shadow-lg">
        <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: 'url("https://placehold.co/1920x1080/4A00B7/ffffff?text=Luxury+Texture")' }}></div>
        <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 drop-shadow-lg">
              Discover <span className="text-yellow-300">Aethel</span> Anti-Aging Serum
            </h1>
            <p className="text-lg md:text-xl mb-8 opacity-90 max-w-md mx-auto md:mx-0">
              Unlock timeless beauty with our revolutionary serum, meticulously crafted to rejuvenate and restore your skin's youthful glow.
            </p>
            <button className="bg-yellow-400 hover:bg-yellow-500 text-purple-900 font-bold py-3 px-8 rounded-full shadow-lg transform transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-yellow-300 focus:ring-opacity-75">
              Shop Now
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img
              src="https://placehold.co/400x500/8B5CF6/ffffff?text=Aethel+Serum"
              alt="Aethel Anti-Aging Serum Bottle"
              className="w-64 md:w-80 lg:w-96 rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Key Ingredients Section */}
      <section className="py-16 bg-white rounded-3xl mx-4 my-8 shadow-xl">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Key Ingredients</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ingredients.map((ingredient, index) => (
              <div
                key={index}
                className="bg-purple-50 p-6 rounded-2xl shadow-md border border-purple-200 hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-xl font-semibold text-purple-800 mb-3">{ingredient.name}</h3>
                <p className="text-gray-700">{ingredient.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Results Section */}
      <section className="py-16 bg-purple-50 rounded-3xl mx-4 my-8 shadow-xl">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Real Results, Real Transformation</h2>
          <p className="text-lg text-gray-700 mb-10 max-w-2xl mx-auto">
            Witness the visible difference "Aethel" can make. These unretouched photos showcase the incredible journey of our users.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col items-center">
              <h3 className="text-2xl font-semibold text-purple-800 mb-4">Before</h3>
              <img
                src="https://placehold.co/400x400/D1C4E9/673AB7?text=Before+Skin"
                alt="Before Aethel Serum"
                className="w-full max-w-sm rounded-2xl shadow-lg border-4 border-purple-300"
                onError={(e) => { e.currentTarget.src = 'https://placehold.co/400x400/D1C4E9/673AB7?text=Before+Image+Unavailable'; }}
              />
              <p className="mt-4 text-gray-600 italic">"Fine lines and uneven tone."</p>
            </div>
            <div className="flex flex-col items-center">
              <h3 className="text-2xl font-semibold text-purple-800 mb-4">After</h3>
              <img
                src="https://placehold.co/400x400/C5CAE9/3F51B5?text=After+Skin"
                alt="After Aethel Serum"
                className="w-full max-w-sm rounded-2xl shadow-lg border-4 border-indigo-300"
                onError={(e) => { e.currentTarget.src = 'https://placehold.co/400x400/C5CAE9/3F51B5?text=After+Image+Unavailable'; }}
              />
              <p className="mt-4 text-gray-600 italic">"Smoother, brighter, and firmer skin in 30 days."</p>
            </div>
          </div>
          <p className="mt-10 text-sm text-gray-500">
            *Individual results may vary. Based on a 30-day consumer study.
          </p>
        </div>
      </section>

      {/* Dermatologist Testimonials Section */}
      <section className="py-16 bg-white rounded-3xl mx-4 my-8 shadow-xl">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">What Dermatologists Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-100 to-indigo-100 p-8 rounded-2xl shadow-lg border border-purple-200 flex flex-col items-center text-center"
              >
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-24 h-24 rounded-full object-cover mb-6 border-4 border-purple-400 shadow-md"
                />
                <p className="text-lg italic text-gray-700 mb-6">"{testimonial.quote}"</p>
                <p className="font-semibold text-purple-800">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Options Section */}
      <section className="py-16 bg-purple-50 rounded-3xl mx-4 my-8 shadow-xl">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Flexible Subscription Options</h2>
          <p className="text-lg text-gray-700 mb-10 max-w-2xl mx-auto">
            Choose the plan that best fits your skincare routine and enjoy continuous benefits with exclusive savings.
          </p>
          <div className="flex flex-col lg:flex-row justify-center gap-8">
            {subscriptionOptions.map((option) => (
              <div
                key={option.id}
                className={`bg-white p-8 rounded-2xl shadow-lg border-2 ${
                  selectedSubscription === option.id ? 'border-purple-600 ring-4 ring-purple-300' : 'border-gray-200'
                } transform transition-all duration-300 hover:scale-105 cursor-pointer`}
                onClick={() => setSelectedSubscription(option.id)}
              >
                <h3 className="text-2xl font-bold text-purple-800 mb-4">{option.name}</h3>
                <p className="text-4xl font-extrabold text-indigo-700 mb-6">{option.price}</p>
                <p className="text-gray-700 mb-6">{option.description}</p>
                <ul className="text-left text-gray-600 mb-8 space-y-2">
                  {option.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                      {benefit}
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-xl shadow-md transform transition-transform duration-300 hover:scale-100 focus:outline-none focus:ring-4 focus:ring-purple-300 focus:ring-opacity-75">
                  Select {option.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Money-Back Guarantee Section */}
      <section className="py-16 bg-indigo-700 text-white rounded-t-3xl mx-4 my-8 shadow-xl">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Promise: 30-Day Money-Back Guarantee</h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90">
            We are confident you'll love the results. If you're not completely satisfied with "Aethel" Anti-Aging Serum, simply return it within 30 days for a full refund, no questions asked. Your satisfaction is our priority.
          </p>
          <div className="mt-10">
            <button className="bg-white hover:bg-gray-100 text-indigo-800 font-bold py-3 px-8 rounded-full shadow-lg transform transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-75">
              Learn More About Our Guarantee
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 rounded-t-3xl">
        <div className="container mx-auto px-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Aethel Skincare. All rights reserved.</p>
          <p className="mt-2">
            <a href="#" className="hover:text-white transition-colors duration-200 mx-2">Privacy Policy</a> |
            <a href="#" className="hover:text-white transition-colors duration-200 mx-2">Terms of Service</a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
