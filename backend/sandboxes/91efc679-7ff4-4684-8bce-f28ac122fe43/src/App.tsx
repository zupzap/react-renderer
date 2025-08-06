import React from 'react';
import { BookingWidget } from './components/BookingWidget';
import { PropertyDetails } from './components/PropertyDetails';
import { propertyData } from './mockData';

const App: React.FC = () => {
  return (
    <div className="bg-gray-50 font-sans leading-normal tracking-normal">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-3 lg:gap-x-12">
          <div className="lg:col-span-2">
            <PropertyDetails property={propertyData} />
          </div>
          <div className="mt-12 lg:mt-0">
            <aside className="sticky top-28">
              <BookingWidget
                pricePerNight={propertyData.pricePerNight}
                rating={propertyData.rating}
                reviewCount={propertyData.reviewCount}
                maxGuests={propertyData.specs.guests}
              />
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
