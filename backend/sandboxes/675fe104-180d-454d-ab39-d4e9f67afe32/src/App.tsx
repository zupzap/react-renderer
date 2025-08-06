import React, { useState, useRef, ReactNode } from 'react';

// --- TYPE DEFINITIONS ---
interface Ingredient {
  name: string;
  description: string;
  icon: ReactNode;
}

interface Testimonial {
  quote: string;
  name: string;
  title: string;
}

interface Plan {
  id: 'one-time' | 'monthly';
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  bestValue?: boolean;
}

// --- SVG ICON COMPONENTS ---
const LeafIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const DropletIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a7.5 7.5 0 014.065-6.572l-1.03-1.03a.5.5 0 01.354-.854l2.293.218a.5.5 0 01.44.44l.218 2.293a.5.5 0 01-.854.354l-1.03-1.03A7.5 7.5 0 017 16z" />
     <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 110-18 9 9 0 010 18z" />
  </svg>
);

const ScienceIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
  </svg>
);

// --- MOCK DATA ---
const ingredientsData: Ingredient[] = [
  {
    name: 'Bio-Retinol',
    description: 'A natural, plant-based alternative to retinol that reduces fine lines without irritation.',
    icon: <LeafIcon className="w-8 h-8 text-violet-400" />,
  },
  {
    name: 'Hyaluronic Acid',
    description: 'Holds up to 1000x its weight in water, providing deep, lasting hydration for plump skin.',
    icon: <DropletIcon className="w-8 h-8 text-violet-400" />,
  },
  {
    name: 'Peptide Complex',
    description: 'Signals skin to produce more collagen, improving firmness and elasticity.',
    icon: <ScienceIcon className="w-8 h-8 text-violet-400" />,
  },
];

const testimonialsData: Testimonial[] = [
  {
    quote: '"AuraElixir is a breakthrough in cosmetic science. Its unique blend of ingredients delivers visible results that I confidently recommend to my patients seeking a non-invasive solution to aging."',
    name: 'Dr. Eleanor Vance',
    title: 'Board-Certified Dermatologist',
  },
  {
    quote: '"The clinical data behind AuraElixir is impressive. The combination of bio-retinol and peptides provides a powerful yet gentle effect, making it suitable for even sensitive skin types."',
    name: 'Dr. Julian Hayes',
    title: 'Cosmetic Research Scientist',
  },
];

const pricingPlans: Plan[] = [
    {
        id: 'one-time',
        name: 'One-Time Purchase',
        price: 120,
        description: 'Try one bottle today.'
    },
    {
        id: 'monthly',
        name: 'Monthly Subscription',
        price: 95,
        originalPrice: 120,
        description: 'Save 20% + free shipping.',
        bestValue: true
    }
]

// --- UI COMPONENTS ---

const Header: React.FC = () => (
  <header className="bg-neutral-900/50 backdrop-blur-lg sticky top-0 z-50">
    <div className="container mx-auto px-6 py-4">
      <h1 className="text-2xl font-serif font-bold text-violet-400 tracking-wider">AuraElixir</h1>
    </div>
  </header>
);

const Hero: React.FC<{ onCTAClick: () => void }> = ({ onCTAClick }) => (
  <section className="relative text-white py-20 md:py-32 bg-neutral-900">
     <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 to-neutral-800"></div>
     <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/clean-gray-paper.png')]"></div>
     <div className="container mx-auto px-6 text-center relative z-10">
      <h2 className="text-4xl md:text-6xl font-serif font-extrabold text-white leading-tight">Rediscover Timeless Radiance</h2>
      <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-neutral-300">A revolutionary anti-aging serum crafted with the purest ingredients to restore your skin's youthful glow. Experience visible results in just 30 days.</p>
      <button 
        onClick={onCTAClick}
        aria-label="Shop AuraElixir Now"
        className="mt-8 px-8 py-4 bg-violet-500 text-white font-bold text-lg rounded-full hover:bg-violet-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-violet-500/20"
      >
        Choose Your Plan
      </button>
    </div>
  </section>
);

const Ingredients: React.FC<{ ingredients: Ingredient[] }> = ({ ingredients }) => (
  <section className="py-16 sm:py-24 bg-neutral-800">
    <div className="container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto">
        <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white">Powered by Nature, Perfected by Science</h3>
        <p className="mt-4 text-lg text-neutral-400">We meticulously source potent, clinically-proven ingredients to create a formula that is both effective and gentle on your skin.</p>
      </div>
      <div className="mt-12 grid md:grid-cols-3 gap-10">
        {ingredients.map((ingredient) => (
          <div key={ingredient.name} className="bg-neutral-900 p-8 rounded-xl shadow-lg border border-neutral-700/50 flex flex-col items-center text-center">
            <div className="flex-shrink-0 mb-4 bg-neutral-700 p-3 rounded-full">{ingredient.icon}</div>
            <h4 className="text-xl font-bold text-white font-serif">{ingredient.name}</h4>
            <p className="mt-2 text-neutral-400">{ingredient.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Results: React.FC = () => (
    <section className="py-16 sm:py-24 bg-neutral-900">
        <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto">
                <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white">Visible Transformation</h3>
                <p className="mt-4 text-lg text-neutral-400">Our customers experience remarkable improvements in skin texture, firmness, and wrinkle reduction.</p>
            </div>
            <div className="mt-12 grid md:grid-cols-2 gap-8 items-center">
                <div className="text-center">
                    <img src="https://images.unsplash.com/photo-1581183284837-45a7657a4968?q=80&w=800&auto=format&fit=crop" alt="Woman's face with wrinkles before using the serum" className="rounded-lg shadow-2xl mx-auto" />
                    <p className="mt-4 text-xl font-bold text-neutral-400 tracking-widest">BEFORE</p>
                </div>
                <div className="text-center">
                    <img src="https://images.unsplash.com/photo-1563275037-23a5e9559a4a?q=80&w=800&auto=format&fit=crop" alt="Woman's face with smoother skin after using the serum" className="rounded-lg shadow-2xl mx-auto" />
                    <p className="mt-4 text-xl font-bold text-violet-400 tracking-widest">AFTER</p>
                </div>
            </div>
        </div>
    </section>
);

const Testimonials: React.FC<{ testimonials: Testimonial[] }> = ({ testimonials }) => (
    <section className="py-16 sm:py-24 bg-neutral-800">
        <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto">
                <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white">Trusted by Experts</h3>
                <p className="mt-4 text-lg text-neutral-400">Dermatologists and skincare professionals endorse AuraElixir for its efficacy and premium formulation.</p>
            </div>
            <div className="mt-12 grid lg:grid-cols-2 gap-8">
                {testimonials.map((testimonial) => (
                    <figure key={testimonial.name} className="bg-neutral-900 p-8 rounded-xl shadow-lg border border-neutral-700/50">
                        <blockquote className="text-neutral-300 text-lg italic">{testimonial.quote}</blockquote>
                        <figcaption className="mt-6 flex items-center">
                            <div className="w-12 h-12 bg-violet-500 rounded-full flex items-center justify-center font-bold text-white text-xl font-serif">{testimonial.name.charAt(3).toUpperCase()}{testimonial.name.split(' ')[1].charAt(0)}</div>
                            <div className="ml-4">
                                <p className="font-bold text-white">{testimonial.name}</p>
                                <p className="text-violet-400 text-sm">{testimonial.title}</p>
                            </div>
                        </figcaption>
                    </figure>
                ))}
            </div>
        </div>
    </section>
);

const Pricing: React.FC<{ plans: Plan[]; elementRef: React.RefObject<HTMLDivElement> }> = ({ plans, elementRef }) => {
    const [selectedPlanId, setSelectedPlanId] = useState<Plan['id']>('monthly');

    const handlePlanSelect = (id: Plan['id']) => {
        setSelectedPlanId(id);
    };
    
    const handleAddToCart = () => {
        const selectedPlan = plans.find(p => p.id === selectedPlanId);
        if (!selectedPlan) return;
        console.log('Added to cart:', selectedPlan);
        alert(`${selectedPlan.name} added to cart! Check the console for details.`);
    }

    return (
        <section ref={elementRef} className="py-16 sm:py-24 bg-neutral-900">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white">Invest In Your Skin</h3>
                    <p className="mt-4 text-lg text-neutral-400">Choose the plan that's right for you. Subscribe and save for continuous, radiant results.</p>
                </div>
                <div className="mt-12 max-w-2xl mx-auto grid md:grid-cols-2 gap-6">
                    {plans.map((plan) => {
                        const isSelected = selectedPlanId === plan.id;
                        return (
                            <div
                                key={plan.id}
                                onClick={() => handlePlanSelect(plan.id)}
                                onKeyPress={(e) => e.key === 'Enter' && handlePlanSelect(plan.id)}
                                tabIndex={0}
                                role="radio"
                                aria-checked={isSelected}
                                aria-label={`Select ${plan.name}`}
                                className={`relative p-8 rounded-xl border-2 cursor-pointer transition-all duration-300 ${isSelected ? 'bg-neutral-700 border-violet-500' : 'bg-neutral-800 border-neutral-700 hover:border-violet-400'}`}
                            >
                                {plan.bestValue && <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-violet-500 text-white px-3 py-1 text-sm font-bold rounded-full">BEST VALUE</div>}
                                <h4 className="text-2xl font-bold text-white font-serif text-center">{plan.name}</h4>
                                <div className="text-center mt-4">
                                    {plan.originalPrice && <span className="text-xl text-neutral-500 line-through mr-2">${plan.originalPrice}</span>}
                                    <span className="text-4xl font-extrabold text-violet-400">${plan.price}</span>
                                    <span className="text-neutral-400">/ bottle</span>
                                </div>
                                <p className="text-center mt-2 text-neutral-300 h-12">{plan.description}</p>
                            </div>
                        )
                    })}
                </div>
                <div className="mt-8 text-center">
                    <button
                        onClick={handleAddToCart}
                        aria-label="Add selected plan to cart"
                        className="w-full max-w-md mx-auto py-4 bg-violet-500 text-white font-bold text-lg rounded-full hover:bg-violet-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-violet-500/20"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </section>
    );
};

const Guarantee: React.FC = () => (
    <section className="py-16 bg-neutral-800">
        <div className="container mx-auto px-6">
            <div className="bg-neutral-900 border-2 border-violet-500/50 rounded-xl p-8 md:p-12 text-center max-w-4xl mx-auto shadow-2xl">
                <h4 className="text-2xl sm:text-3xl font-bold text-violet-400 font-serif">Our 30-Day Radiance Guarantee</h4>
                <p className="mt-4 text-lg text-neutral-300">We are so confident in the transformative power of AuraElixir that we offer a 30-day money-back guarantee. If you're not completely satisfied with your results, contact us for a full refund, no questions asked.</p>
            </div>
        </div>
    </section>
);

const Footer: React.FC = () => (
    <footer className="py-8 bg-neutral-900">
        <div className="container mx-auto px-6 text-center text-neutral-500">
            <p>&copy; {new Date().getFullYear()} AuraElixir. All Rights Reserved.</p>
            <p className="text-sm mt-2">These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.</p>
        </div>
    </footer>
);

// --- MAIN APP COMPONENT ---
const App: React.FC = () => {
  const pricingRef = useRef<HTMLDivElement>(null);

  const handleHeroCTAClick = () => {
    pricingRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-neutral-900 min-h-screen font-sans">
      <Header />
      <main>
        <Hero onCTAClick={handleHeroCTAClick} />
        <Ingredients ingredients={ingredientsData} />
        <Results />
        <Testimonials testimonials={testimonialsData} />
        <Pricing plans={pricingPlans} elementRef={pricingRef} />
        <Guarantee />
      </main>
      <Footer />
    </div>
  );
};

export default App;
