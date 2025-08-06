import React, { useState, FormEvent, FC } from 'react';

// --- TYPE DEFINITIONS ---
interface Property {
  id: string;
  imageUrl: string;
  imageAlt: string;
  title: string;
  location: string;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
}

interface AccommodationType {
  name: string;
  icon: React.ReactNode;
}

// --- MOCK DATA ---
const mockProperties: Property[] = [
  {
    id: 'p1',
    imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
    imageAlt: 'Luxury villa with a pool',
    title: 'Modern Beachfront Villa',
    location: 'Malibu, California',
    pricePerNight: 850,
    rating: 4.95,
    reviewCount: 120,
  },
  {
    id: 'p2',
    imageUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    imageAlt: 'Cozy suburban house with a garden',
    title: 'Charming Urban Getaway',
    location: 'Brooklyn, New York',
    pricePerNight: 240,
    rating: 4.88,
    reviewCount: 254,
  },
  {
    id: 'p3',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    imageAlt: 'Modern house with large windows',
    title: 'Sunny Architectural Home',
    location: 'Austin, Texas',
    pricePerNight: 475,
    rating: 4.99,
    reviewCount: 89,
  },
  {
    id: 'p4',
    imageUrl: 'https://images.unsplash.com/photo-1598228723793-52759bba239c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2148&q=80',
    imageAlt: 'Secluded cabin in the woods',
    title: 'Rustic Forest Cabin',
    location: 'Asheville, North Carolina',
    pricePerNight: 195,
    rating: 4.75,
    reviewCount: 312,
  },
    {
    id: 'p5',
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    imageAlt: 'Spacious family home',
    title: 'Spacious Family Home',
    location: 'Orlando, Florida',
    pricePerNight: 320,
    rating: 4.81,
    reviewCount: 150,
  },
  {
    id: 'p6',
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80',
    imageAlt: 'Modern villa with infinity pool',
    title: 'Glass House Oasis',
    location: 'Scottsdale, Arizona',
    pricePerNight: 1200,
    rating: 5.0,
    reviewCount: 45,
  },
];

// --- SVG ICON COMPONENTS ---
const LogoIcon: FC = () => (
  <svg className="h-8 w-8 text-rose-500" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5z"/>
  </svg>
);

const SearchIcon: FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const StarIcon: FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const accommodationTypes: AccommodationType[] = [
    { name: 'Entire homes', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> },
    { name: 'Cabins', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> },
    { name: 'Unique stays', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg> },
    { name: 'Pets allowed', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
];

// --- HEADER COMPONENT ---
const Header: FC = () => (
  <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm z-10 shadow-sm">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-20">
        <a href="#" className="flex items-center space-x-2" aria-label="Homepage">
          <LogoIcon />
          <span className="font-bold text-2xl text-rose-500 hidden sm:inline">airhome</span>
        </a>
        <nav className="hidden md:flex items-center space-x-8 font-medium text-gray-600">
          <a href="#" className="hover:text-rose-500 transition-colors">Stays</a>
          <a href="#" className="hover:text-rose-500 transition-colors">Experiences</a>
          <a href="#" className="hover:text-rose-500 transition-colors">Online Experiences</a>
        </nav>
        <div className="flex items-center space-x-4">
          <a href="#" className="font-medium text-gray-700 hover:text-rose-500 transition-colors hidden md:block">Become a host</a>
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors" aria-label="User menu">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
      </div>
    </div>
  </header>
);

// --- SEARCH BAR COMPONENT ---
const SearchBar: FC = () => {
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!location || !checkIn || !checkOut || !guests) {
      setError('Please fill in all fields to search.');
      return;
    }

    const searchDetails = { location, checkIn, checkOut, guests };
    console.log('Searching with:', searchDetails);
    setSuccessMessage(`Searching for stays in ${location}...`);

    // Clear form after 2 seconds
    setTimeout(() => {
      setSuccessMessage(null);
      setLocation('');
      setCheckIn('');
      setCheckOut('');
      setGuests('');
    }, 2000);
  };

  return (
    <div className="bg-white rounded-full shadow-lg p-3 w-full max-w-3xl mx-auto">
      <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-10 items-center gap-4">
        <div className="md:col-span-3">
          <label htmlFor="location" className="sr-only">Location</label>
          <input 
            id="location"
            type="text" 
            placeholder="Where are you going?" 
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full text-sm font-medium p-2 bg-transparent focus:outline-none"
          />
        </div>
        <div className="hidden md:block w-px h-6 bg-gray-200"></div>
        <div className="md:col-span-2">
          <label htmlFor="checkin" className="sr-only">Check-in</label>
          <input 
            id="checkin"
            type="text" 
            placeholder="Check in" 
            onFocus={(e) => e.target.type='date'}
            onBlur={(e) => e.target.type='text'}
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full text-sm font-medium p-2 bg-transparent focus:outline-none"
          />
        </div>
        <div className="hidden md:block w-px h-6 bg-gray-200"></div>
        <div className="md:col-span-2">
          <label htmlFor="checkout" className="sr-only">Check-out</label>
          <input 
            id="checkout"
            type="text" 
            placeholder="Check out" 
            onFocus={(e) => e.target.type='date'}
            onBlur={(e) => e.target.type='text'}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full text-sm font-medium p-2 bg-transparent focus:outline-none"
          />
        </div>
        <div className="hidden md:block w-px h-6 bg-gray-200"></div>
        <div className="md:col-span-2 flex items-center justify-between">
          <label htmlFor="guests" className="sr-only">Guests</label>
          <input 
            id="guests"
            type="text" 
            placeholder="Add guests" 
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full text-sm font-medium p-2 bg-transparent focus:outline-none"
          />
          <button 
            type="submit" 
            className="bg-rose-500 text-white rounded-full p-3 hover:bg-rose-600 transition-colors flex items-center justify-center"
            aria-label="Search"
          >
            <SearchIcon className="h-4 w-4" />
          </button>
        </div>
      </form>
      {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
      {successMessage && <p className="text-green-500 text-sm mt-2 text-center">{successMessage}</p>}
    </div>
  );
};

// --- HERO SECTION COMPONENT ---
const Hero: FC = () => (
  <div className="pt-20 bg-gray-50">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-800 leading-tight mb-6">
            Find your next 
            <span className="text-rose-500"> perfect stay</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-10">
            Discover amazing places to stay for your next adventure. Unforgettable homes, experiences, and more.
        </p>
        <SearchBar />
    </div>
  </div>
);

// --- ACCOMMODATION TYPE CARD COMPONENT ---
interface AccommodationTypeCardProps {
    type: AccommodationType;
}

const AccommodationTypeCard: FC<AccommodationTypeCardProps> = ({ type }) => (
    <div 
        className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow cursor-pointer border border-gray-100 hover:border-rose-200"
        tabIndex={0}
        aria-label={`Find ${type.name}`}
    >
        <div className="text-rose-500 mb-3">{type.icon}</div>
        <span className="font-semibold text-gray-700">{type.name}</span>
    </div>
);


// --- PROPERTY CARD COMPONENT ---
interface PropertyCardProps {
  property: Property;
}

const PropertyCard: FC<PropertyCardProps> = ({ property }) => (
  <div className="group cursor-pointer">
    <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-2xl bg-gray-200">
        <img src={property.imageUrl} alt={property.imageAlt} className="w-full h-full object-cover object-center group-hover:opacity-90 group-hover:scale-105 transition-transform duration-300" />
    </div>
    <div className="mt-4 flex justify-between">
        <div>
            <h3 className="text-sm font-bold text-gray-800">{property.title}</h3>
            <p className="mt-1 text-sm text-gray-500">{property.location}</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">${property.pricePerNight} <span className="font-normal">night</span></p>
        </div>
        <div className="flex items-start text-sm font-bold text-gray-800">
            <StarIcon />
            <span className="ml-1">{property.rating.toFixed(2)}</span>
        </div>
    </div>
  </div>
);

// --- FOOTER COMPONENT ---
const Footer: FC = () => (
    <footer className="bg-gray-100 border-t border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Support</h3>
                    <ul className="mt-4 space-y-4">
                        <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Help Center</a></li>
                        <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Safety information</a></li>
                        <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Cancellation options</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Community</h3>
                    <ul className="mt-4 space-y-4">
                        <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Airbnb.org: disaster relief</a></li>
                        <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Support Afghan refugees</a></li>
                        <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Combating discrimination</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Hosting</h3>
                    <ul className="mt-4 space-y-4">
                        <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Try hosting</a></li>
                        <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">AirCover for Hosts</a></li>
                        <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Explore hosting resources</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">About</h3>
                    <ul className="mt-4 space-y-4">
                        <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Newsroom</a></li>
                        <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Learn about new features</a></li>
                        <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Careers</a></li>
                    </ul>
                </div>
            </div>
            <div className="mt-12 border-t border-gray-200 pt-8 flex items-center justify-between">
                <p className="text-base text-gray-400">&copy; 2023 airhome, Inc.</p>
                 <div className="flex items-center space-x-2">
                    <LogoIcon />
                    <span className="font-bold text-xl text-rose-500">airhome</span>
                </div>
            </div>
        </div>
    </footer>
);


// --- MAIN APP COMPONENT ---
const App: React.FC = () => {
  return (
    <div className="bg-white antialiased text-gray-800">
      <Header />
      <main>
        <Hero />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <section aria-labelledby="accommodation-types-heading">
                <h2 id="accommodation-types-heading" className="text-2xl font-bold text-gray-900 mb-8">Explore by type</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                    {accommodationTypes.map(type => <AccommodationTypeCard key={type.name} type={type} />)}
                </div>
            </section>
        
            <section aria-labelledby="featured-properties-heading" className="mt-20">
              <h2 id="featured-properties-heading" className="text-2xl font-bold text-gray-900 mb-8">Featured Stays</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                {mockProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
