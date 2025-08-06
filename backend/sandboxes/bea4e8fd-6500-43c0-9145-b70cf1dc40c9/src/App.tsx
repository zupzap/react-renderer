import React from 'react';
import ProductDetails from './components/ProductDetails';
import BeforeAfter from './components/BeforeAfter';
import Testimonials from './components/Testimonials';
import SubscriptionOptions from './components/SubscriptionOptions';
import Guarantee from './components/Guarantee';

const App: React.FC = () => {
  return (
    <div className="font-sans antialiased bg-gray-100 text-gray-900">
      <header className="bg-white shadow-md">
        <div className="container mx-auto py-6 px-4">
          <h1 className="text-3xl font-bold text-center">Luxury Anti-Aging Serum</h1>
        </div>
      </header>

      <main className="container mx-auto py-12 px-4">
        <ProductDetails />
        <BeforeAfter />
        <Testimonials />
        <SubscriptionOptions />
        <Guarantee />
      </main>

      <footer className="bg-gray-800 text-white py-6 text-center">
        <p>&copy; {new Date().getFullYear()} All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default App;
