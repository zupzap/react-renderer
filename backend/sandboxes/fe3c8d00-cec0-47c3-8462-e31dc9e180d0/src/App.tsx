import React from 'react';
import HeroSection from './components/HeroSection';
import IngredientsSection from './components/IngredientsSection';
import ResultsSection from './components/ResultsSection';
import TestimonialsSection from './components/TestimonialsSection';
import SubscriptionSection from './components/SubscriptionSection';
import GuaranteeSection from './components/GuaranteeSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans">
      <HeroSection />
      <IngredientsSection />
      <ResultsSection />
      <TestimonialsSection />
      <SubscriptionSection />
      <GuaranteeSection />
      <Footer />
    </div>
  );
}

export default App;
