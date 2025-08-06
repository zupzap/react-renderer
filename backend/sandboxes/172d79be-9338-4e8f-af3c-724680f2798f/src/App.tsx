import React, { useState, useEffect, useRef } from 'react';

interface Ingredient {
  name: string;
  description: string;
  icon: string; // Using emoji for simplicity
}

interface ResultImage {
  id: string;
  before: string; // Placeholder for image URL
  after: string; // Placeholder for image URL
  alt: string;
}

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  credentials: string;
}

interface SubscriptionOption {
  id: string;
  name: string;
  price: number;
  originalPrice?: number; // For discounted options
  description: string;
  discountPercentage?: number;
}

const App: React.FC = () => {
  const [selectedSubscription, setSelectedSubscription] = useState<string>('subscribe-save');

  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    // Simulate API call for data if needed. For this exercise, data is hardcoded.
    // No actual effect needed here for static content.
  }, []);

  const handleSubscriptionChange = (optionId: string) => {
    setSelectedSubscription(optionId);
  };

  const handleAddToCart = () => {
    const selectedOption = subscriptionOptions.find(opt => opt.id === selectedSubscription);
    if (!selectedOption) {
      alert('Please select a subscription option.');
      return;
    }
    alert(`Added '${selectedOption.name}' to cart for $${selectedOption.price.toFixed(2)}!`);
  };

  const ingredients: Ingredient[] = [
    { name: 'Hyaluronic Acid', description: 'Deeply hydrates and plumps skin, reducing the appearance of fine lines.', icon: '💧' },
    { name: 'Peptide Complex', description: 'Stimulates collagen production for improved elasticity and firmness.', icon: '🧬' },
    { name: 'Retinol', description: 'Accelerates cell turnover, diminishing wrinkles and uneven tone.', icon: '🌟' },
    { name: 'Vitamin C', description: 'Brightens complexion, protects against environmental damage, and boosts radiance.', icon: '🍊' },
    { name: 'Ceramides', description: 'Restores skin barrier function, locking in moisture and protecting against irritants.', icon: '🛡️' }
  ];

  const results: ResultImage[] = [
    { id: '1', before: 'https://via.placeholder.com/300x200/FFDDC1?text=Before', after: 'https://via.placeholder.com/300x200/C1FFDD?text=After', alt: 'Woman showing reduced wrinkles' },
    { id: '2', before: 'https://via.placeholder.com/300x200/FFDDC1?text=Before', after: 'https://via.placeholder.com/300x200/C1FFDD?text=After', alt: 'Man with improved skin texture' },
    { id: '3', before: 'https://via.placeholder.com/300x200/FFDDC1?text=Before', after: 'https://via.placeholder.com/300x200/C1FFDD?text=After', alt: 'Woman with brighter, even skin tone' }
  ];

  const testimonials: Testimonial[] = [
    { id: '1', quote: 'I recommend this serum to all my patients seeking significant anti-aging results. The blend of peptides and retinol is truly transformative.', author: 'Dr. Evelyn Reed', credentials: 'MD, Board-Certified Dermatologist' },
    { id: '2', quote: 'The hydration and radiance boost from this serum are unparalleled. It visibly reduces fine lines and improves overall skin health.', author: 'Dr. Marcus Chen', credentials: 'MD, PhD in Dermatology' },
    { id: '3', quote: 'Finally, a serum that delivers on its promises. My skin feels firmer and looks years younger after just a few weeks of use.', author: 'Dr. Sophia Miller', credentials: 'MD, Cosmetic Dermatologist' }
  ];

  const subscriptionOptions: SubscriptionOption[] = [
    { id: 'one-time', name: 'One-Time Purchase', price: 99.99, description: 'Single purchase, no commitment.' },
    { id: 'subscribe-save', name: 'Subscribe & Save', price: 79.99, originalPrice: 99.99, description: 'Get 20% off and free shipping with monthly deliveries.', discountPercentage: 20 }
  ];

  const HeroSection: React.FC = () => (
    <section ref={el => sectionRefs.current['hero'] = el} className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-20 px-4 sm:px-6 lg:px-8 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4 animate-fadeInUp">
          Ageless Radiance Anti-Aging Serum
        </h1>
        <p className="text-lg sm:text-xl lg:text-2xl mb-8 font-light text-gray-300 animate-fadeInUp delay-100">
          Unlock Youthful Luminosity: Rejuvenate Your Skin, Defy Time.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fadeInUp delay-200">
          <a href="#subscription" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105" aria-label="Explore subscription options">
            Get Yours Now
          </a>
          <a href="#ingredients" className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-gray-900 transition duration-300 ease-in-out transform hover:scale-105" aria-label="Learn about ingredients">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );

  const IngredientsSection: React.FC = () => (
    <section ref={el => sectionRefs.current['ingredients'] = el} id="ingredients" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12 animate-fadeInDown" tabIndex={0} role="heading" aria-level={2}>
          Potent Ingredients, Proven Results
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ingredients.map((ingredient) => (
            <div
              key={ingredient.name}
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center transform transition duration-300 hover:scale-105 hover:shadow-xl"
              role="listitem"
              aria-labelledby={`ingredient-title-${ingredient.name.replace(/\s+/g, '-')}`}
            >
              <span className="text-5xl mb-4" aria-hidden="true">{ingredient.icon}</span>
              <h3 id={`ingredient-title-${ingredient.name.replace(/\s+/g, '-')}`} className="text-xl font-semibold text-gray-900 mb-2" tabIndex={0}>
                {ingredient.name}
              </h3>
              <p className="text-gray-600 text-base leading-relaxed">
                {ingredient.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const ResultsSection: React.FC = () => (
    <section ref={el => sectionRefs.current['results'] = el} id="results" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-pink-50 to-purple-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12 animate-fadeInDown" tabIndex={0} role="heading" aria-level={2}>
          Real Transformations. Real Confidence.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" role="list">
          {results.map((result) => (
            <div
              key={result.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl"
              role="listitem"
              aria-label={`Before and after result showing ${result.alt}`}
            >
              <div className="grid grid-cols-2 gap-0 border-b border-gray-200">
                <img src={result.before} alt={`${result.alt} - Before`} className="w-full h-48 object-cover object-center" />
                <img src={result.after} alt={`${result.alt} - After`} className="w-full h-48 object-cover object-center" />
              </div>
              <p className="p-4 text-gray-700 text-sm italic" tabIndex={0}>*Individual results may vary.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const TestimonialsSection: React.FC = () => (
    <section ref={el => sectionRefs.current['testimonials'] = el} id="testimonials" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-100">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12 animate-fadeInDown" tabIndex={0} role="heading" aria-level={2}>
          What Dermatologists Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" role="list">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center transform transition duration-300 hover:scale-105 hover:shadow-xl"
              role="listitem"
              aria-labelledby={`testimonial-author-${testimonial.id}`}
            >
              <p className="text-gray-700 text-lg mb-4 italic leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <p id={`testimonial-author-${testimonial.id}`} className="font-semibold text-gray-800" tabIndex={0}>- {testimonial.author}</p>
              <p className="text-sm text-gray-500" tabIndex={0}>{testimonial.credentials}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const SubscriptionOptionsSection: React.FC = () => (
    <section ref={el => sectionRefs.current['subscription'] = el} id="subscription" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12 animate-fadeInDown" tabIndex={0} role="heading" aria-level={2}>
          Choose Your Path to Radiant Skin
        </h2>
        <div className="flex flex-col md:flex-row justify-center gap-8 mb-8" role="radiogroup" aria-label="Select your subscription plan">
          {subscriptionOptions.map((option) => (
            <label
              key={option.id}
              htmlFor={option.id}
              className={`flex-1 p-6 border-2 rounded-xl cursor-pointer transition-all duration-300 ease-in-out
                ${selectedSubscription === option.id ? 'border-indigo-600 shadow-lg bg-indigo-50' : 'border-gray-300 bg-white hover:border-gray-400'}`}
              tabIndex={0} // Make label focusable
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleSubscriptionChange(option.id);
                }
              }}
              role="radio"
              aria-checked={selectedSubscription === option.id}
              aria-label={option.name}
            >
              <input
                type="radio"
                id={option.id}
                name="subscription-plan"
                value={option.id}
                checked={selectedSubscription === option.id}
                onChange={() => handleSubscriptionChange(option.id)}
                className="sr-only"
              />
              <div className="flex flex-col items-center">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  {option.name}
                </h3>
                {option.originalPrice ? (
                  <p className="text-sm text-gray-500 line-through">${option.originalPrice.toFixed(2)}</p>
                ) : null}
                <p className="text-4xl font-bold text-indigo-600 mb-2">${option.price.toFixed(2)}</p>
                {option.discountPercentage ? (
                  <p className="text-green-600 font-semibold mb-2">Save {option.discountPercentage}%!</p>
                ) : null}
                <p className="text-gray-600 text-center text-sm">{option.description}</p>
              </div>
            </label>
          ))}
        </div>
        <button
          onClick={handleAddToCart}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-12 rounded-full shadow-xl transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:ring-opacity-75"
          aria-label="Add selected subscription to cart"
        >
          Add to Cart
        </button>
      </div>
    </section>
  );

  const GuaranteeSection: React.FC = () => (
    <section ref={el => sectionRefs.current['guarantee'] = el} className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6 animate-fadeInDown" tabIndex={0} role="heading" aria-level={2}>
          Our Promise to You
        </h2>
        <p className="text-xl font-light text-gray-300 mb-4 leading-relaxed animate-fadeInUp">
          We are so confident in the transformative power of Ageless Radiance that we offer a:
        </p>
        <p className="text-4xl sm:text-5xl font-extrabold text-indigo-400 mb-8 animate-fadeInUp delay-100">
          30-Day Money-Back Guarantee
        </p>
        <p className="text-lg text-gray-400 animate-fadeInUp delay-200">
          If you are not completely satisfied with your results, simply return the product within 30 days for a full refund. No questions asked.
        </p>
      </div>
    </section>
  );

  const Footer: React.FC = () => (
    <footer className="bg-gray-800 text-gray-300 py-8 px-4 sm:px-6 lg:px-8 text-center text-sm">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} Ageless Radiance. All rights reserved.</p>
        <nav aria-label="Footer navigation">
          <ul className="flex gap-4 sm:gap-8" role="list">
            <li role="listitem"><a href="#hero" className="hover:text-white transition-colors duration-200" aria-label="Back to top of page">Home</a></li>
            <li role="listitem"><a href="#ingredients" className="hover:text-white transition-colors duration-200" aria-label="Scroll to ingredients section">Ingredients</a></li>
            <li role="listitem"><a href="#results" className="hover:text-white transition-colors duration-200" aria-label="Scroll to before and after results section">Results</a></li>
            <li role="listitem"><a href="#testimonials" className="hover:text-white transition-colors duration-200" aria-label="Scroll to dermatologist testimonials section">Testimonials</a></li>
            <li role="listitem"><a href="#subscription" className="hover:text-white transition-colors duration-200" aria-label="Scroll to subscription options section">Subscribe</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );

  return (
    <div className="font-sans antialiased text-gray-900">
      <main className="min-h-screen">
        <HeroSection />
        <IngredientsSection />
        <ResultsSection />
        <TestimonialsSection />
        <SubscriptionOptionsSection />
        <GuaranteeSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
