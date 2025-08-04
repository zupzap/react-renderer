import React, { useState, useEffect, useRef } from 'react';

function App() {
  const [purchaseType, setPurchaseType] = useState('one-time');
  const [deliveryFrequency, setDeliveryFrequency] = useState('30');
  const [activeTab, setActiveTab] = useState('results');
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const sliderContainerRef = useRef(null);

  const handleSliderMove = (clientX) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const width = rect.width;
    let percentage = (x / width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e) => {
    if (isDragging) {
      handleSliderMove(e.clientX);
    }
  };

  const handleTouchStart = () => setIsDragging(true);
  const handleTouchEnd = () => setIsDragging(false);
  
  const handleTouchMove = (e) => {
    if (isDragging) {
      handleSliderMove(e.touches[0].clientX);
    }
  };


  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleTouchEnd);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isDragging]);

  const ingredients = [
    {
      name: 'Quantum-Lift™ Peptides',
      description: 'A proprietary blend of signal peptides that encourages collagen synthesis, visibly firming and lifting the skin.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      name: 'Hyaluronic Acid Matrix',
      description: 'A cross-linked form of hyaluronic acid that creates a "second skin" to lock in moisture for up to 72 hours.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
        </svg>
      ),
    },
    {
      name: 'Bioluminescent Algae',
      description: 'Sourced from the deep sea, this extract converts UV light into a soft-focus glow, blurring imperfections.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
  ];

  const testimonials = [
    {
      quote: 'Elysian Glow represents a significant leap forward in cosmetic science. The clinical data on its peptide complex is among the most impressive I have seen for a topical treatment.',
      name: 'Dr. Alistair Finch',
      title: 'Board-Certified Dermatologist',
    },
    {
      quote: 'My patients are consistently thrilled with the visible reduction in fine lines and improved skin texture. It has become my top recommendation for non-invasive age management.',
      name: 'Dr. Helena Shaw',
      title: 'Aesthetic Medicine Specialist',
    },
     {
      quote: 'The formulation is elegant and highly effective, suitable for even sensitive skin types. The combination of hydration and cellular regeneration is perfectly balanced.',
      name: 'Dr. Marcus Thorne',
      title: 'Director of Cosmetic Research',
    },
  ];

  const oneTimePrice = 149.00;
  const subscribePrice = 125.00;

  return (
    <div className="bg-slate-900 text-gray-200 font-sans antialiased">
      <main className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden px-4">
           <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-black z-0"></div>
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=2787&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 flex justify-center">
                 <img src="https://assets.codepen.io/11920512/serum-bottle.png" alt="Elysian Glow Serum Bottle" className="w-64 md:w-80 lg:w-96 drop-shadow-[0_20px_20px_rgba(251,191,36,0.15)]" />
            </div>
            <div className="lg:w-1/2 lg:text-left text-center">
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">
                Elysian Glow
              </h1>
              <p className="mt-4 text-lg md:text-xl text-amber-300">Age-Defying Radiance Serum</p>
              <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-gray-300 leading-relaxed">
                Unlock timeless beauty with our revolutionary serum. Formulated with Nobel Prize-inspired science, Elysian Glow visibly reverses signs of aging for skin that's luminous, firm, and flawlessly smooth.
              </p>
              <a href="#purchase" className="mt-8 inline-block bg-amber-400 text-slate-900 font-bold py-3 px-8 rounded-full hover:bg-amber-300 transition-colors duration-300 transform hover:scale-105 shadow-lg shadow-amber-500/20">
                Experience The Glow
              </a>
            </div>
          </div>
        </section>

        {/* Details Tabs Section */}
        <section className="py-20 px-4 bg-slate-800/50 rounded-t-3xl backdrop-blur-sm -mt-16 relative z-20">
            <div className="max-w-4xl mx-auto">
                {/* Tab Buttons */}
                <div role="tablist" aria-label="Product Details" className="flex justify-center border-b border-slate-700 mb-12">
                    <button
                        role="tab"
                        aria-selected={activeTab === 'results'}
                        aria-controls="results-panel"
                        id="results-tab"
                        onClick={() => setActiveTab('results')}
                        className={`py-3 px-6 font-semibold text-lg transition-colors duration-300 ${activeTab === 'results' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-white'}`}
                    >
                        Results
                    </button>
                    <button
                        role="tab"
                        aria-selected={activeTab === 'ingredients'}
                        aria-controls="ingredients-panel"
                        id="ingredients-tab"
                        onClick={() => setActiveTab('ingredients')}
                        className={`py-3 px-6 font-semibold text-lg transition-colors duration-300 ${activeTab === 'ingredients' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-white'}`}
                    >
                        Ingredients
                    </button>
                    <button
                        role="tab"
                        aria-selected={activeTab === 'testimonials'}
                        aria-controls="testimonials-panel"
                        id="testimonials-tab"
                        onClick={() => setActiveTab('testimonials')}
                        className={`py-3 px-6 font-semibold text-lg transition-colors duration-300 ${activeTab === 'testimonials' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-white'}`}
                    >
                        Testimonials
                    </button>
                </div>

                {/* Tab Panels */}
                <div id="results-panel" role="tabpanel" tabIndex="0" aria-labelledby="results-tab" hidden={activeTab !== 'results'}>
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-serif font-bold text-white">Clinically Proven Transformation</h2>
                        <p className="mt-2 text-gray-400 max-w-2xl mx-auto">In just 4 weeks, users saw dramatic improvements. Drag the slider to see the difference.</p>
                    </div>
                     <div ref={sliderContainerRef} onMouseDown={handleMouseDown} onTouchStart={handleTouchStart} className="relative w-full max-w-3xl mx-auto aspect-[4/3] rounded-lg overflow-hidden cursor-e-resize select-none">
                        <img src="https://images.unsplash.com/photo-1580922383539-a154a4a16b9b?q=80&w=2940&auto=format&fit=crop" alt="Before using the serum" className="absolute inset-0 w-full h-full object-cover"/>
                        <div className="absolute inset-0 w-full h-full" style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}>
                            <img src="https://images.unsplash.com/photo-1559044230-e555776d493a?q=80&w=2940&auto=format&fit=crop" alt="After using the serum, skin is visibly smoother and more radiant" className="absolute inset-0 w-full h-full object-cover"/>
                        </div>
                        <div className="absolute inset-y-0 bg-white w-1" style={{ left: `calc(${sliderPosition}% - 2px)` }}>
                            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 bg-white rounded-full h-10 w-10 grid place-items-center shadow-2xl">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="ingredients-panel" role="tabpanel" tabIndex="0" aria-labelledby="ingredients-tab" hidden={activeTab !== 'ingredients'}>
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-serif font-bold text-white">The Science of Radiance</h2>
                        <p className="mt-2 text-gray-400 max-w-2xl mx-auto">Each drop is a concentrated blend of nature's most potent ingredients, refined by science.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {ingredients.map(ingredient => (
                            <div key={ingredient.name} className="bg-slate-900 p-6 rounded-lg border border-slate-700 text-center transform hover:-translate-y-2 transition-transform duration-300">
                                <div className="flex justify-center mb-4">{ingredient.icon}</div>
                                <h3 className="font-semibold text-xl text-white">{ingredient.name}</h3>
                                <p className="mt-2 text-gray-400 text-sm">{ingredient.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div id="testimonials-panel" role="tabpanel" tabIndex="0" aria-labelledby="testimonials-tab" hidden={activeTab !== 'testimonials'}>
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-serif font-bold text-white">Trusted by Experts</h2>
                        <p className="mt-2 text-gray-400 max-w-2xl mx-auto">Leading dermatologists recommend Elysian Glow for its safety and proven efficacy.</p>
                    </div>
                    <div className="space-y-8">
                        {testimonials.map(testimonial => (
                            <blockquote key={testimonial.name} className="bg-slate-900 p-6 rounded-lg border border-slate-700">
                                <p className="text-gray-300 italic">"{testimonial.quote}"</p>
                                <footer className="mt-4 text-right">
                                    <p className="font-bold text-amber-300">{testimonial.name}</p>
                                    <p className="text-sm text-gray-500">{testimonial.title}</p>
                                </footer>
                            </blockquote>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* Purchase Section */}
        <section id="purchase" className="py-20 px-4 bg-slate-900">
            <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                 <div className="text-center lg:text-left">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">Begin Your Transformation</h2>
                    <p className="mt-4 text-lg text-gray-400">Choose your path to radiant skin. Subscribe for continuous results and exclusive savings.</p>
                     <div className="mt-8 p-6 bg-slate-800 rounded-lg border border-amber-400/30 flex items-center gap-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-amber-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <div>
                           <h3 className="font-bold text-white">30-Day Money-Back Guarantee</h3>
                           <p className="text-sm text-gray-400">Try Elysian Glow risk-free. If you're not completely in love with your results, we'll give you a full refund.</p>
                        </div>
                     </div>
                </div>

                <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 shadow-2xl shadow-black/30">
                    <div className="space-y-4">
                       <button
                         role="radio"
                         aria-checked={purchaseType === 'one-time'}
                         onClick={() => setPurchaseType('one-time')}
                         className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 ${purchaseType === 'one-time' ? 'bg-amber-400/10 border-amber-400' : 'bg-slate-900 border-slate-600 hover:border-slate-500'}`}
                       >
                         <p className="font-bold text-white">One-time Purchase</p>
                         <p className="text-2xl font-bold text-white">${oneTimePrice.toFixed(2)}</p>
                       </button>

                       <button
                         role="radio"
                         aria-checked={purchaseType === 'subscribe'}
                         onClick={() => setPurchaseType('subscribe')}
                         className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 ${purchaseType === 'subscribe' ? 'bg-amber-400/10 border-amber-400' : 'bg-slate-900 border-slate-600 hover:border-slate-500'}`}
                       >
                         <div className="flex justify-between items-center">
                            <div>
                                <p className="font-bold text-white">Subscribe & Save</p>
                                <p className="text-2xl font-bold text-white">${subscribePrice.toFixed(2)}</p>
                            </div>
                            <span className="bg-amber-400 text-slate-900 text-xs font-bold px-2 py-1 rounded-full">SAVE 16%</span>
                         </div>
                       </button>
                    </div>

                    {purchaseType === 'subscribe' && (
                        <div className="mt-6">
                            <label htmlFor="frequency" className="block text-sm font-medium text-gray-300 mb-2">Delivery every</label>
                            <select 
                                id="frequency"
                                value={deliveryFrequency}
                                onChange={(e) => setDeliveryFrequency(e.target.value)}
                                className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
                            >
                                <option value="30">30 days</option>
                                <option value="60">60 days</option>
                                <option value="90">90 days</option>
                            </select>
                        </div>
                    )}

                    <button className="w-full mt-8 bg-amber-400 text-slate-900 font-bold py-4 px-8 rounded-lg text-lg hover:bg-amber-300 transition-colors duration-300 transform hover:scale-105 shadow-lg shadow-amber-500/20">
                        Add to Cart
                    </button>
                </div>
            </div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t border-slate-800 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Elysian Glow Cosmetics. All Rights Reserved.</p>
            <div className="mt-4 space-x-6">
                <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-gray-300 transition-colors">Contact Us</a>
            </div>
        </footer>
      </main>
    </div>
  );
}
export default App;