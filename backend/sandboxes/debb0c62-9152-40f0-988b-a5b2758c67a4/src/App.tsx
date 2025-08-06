import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Hotel, MapPin, Calendar, Users, Search, Star, Plus, Minus, ChevronDown, 
  Building, Home, BedDouble, Warehouse, Globe, Twitter, Facebook, Instagram 
} from 'lucide-react';

// TYPE DEFINITIONS
interface GuestCount {
  adults: number;
  children: number;
}

interface Destination {
  name: string;
  imageUrl: string;
}

interface PropertyType {
  name: string;
  Icon: React.ElementType;
}

interface Property {
  id: number;
  name: string;
  imageUrl: string;
  type: string;
  location: string;
  rating: number;
  reviews: number;
  pricePerNight: number;
  isSuperhost: boolean;
}

// MOCK DATA
const destinations: Destination[] = [
  { name: 'New York', imageUrl: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' },
  { name: 'Paris', imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760c0337?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' },
  { name: 'Tokyo', imageUrl: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' },
  { name: 'Sydney', imageUrl: 'https://images.unsplash.com/photo-1506973035872-942ac2b2dbe8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' },
];

const propertyTypes: PropertyType[] = [
  { name: 'Hotels', Icon: Building },
  { name: 'Apartments', Icon: Home },
  { name: 'Resorts', Icon: BedDouble },
  { name: 'Villas', Icon: Warehouse },
];

const properties: Property[] = [
  { id: 1, name: 'Seaside Luxury Villa', imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80', type: 'Villa', location: 'Malibu, California', rating: 4.9, reviews: 120, pricePerNight: 750, isSuperhost: true },
  { id: 2, name: 'Urban Chic Apartment', imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80', type: 'Apartment', location: 'Downtown, New York', rating: 4.7, reviews: 88, pricePerNight: 320, isSuperhost: false },
  { id: 3, name: 'Mountain Retreat Cabin', imageUrl: 'https://images.unsplash.com/photo-1559738739-a1a7a0a3890d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80', type: 'Cabin', location: 'Aspen, Colorado', rating: 4.95, reviews: 215, pricePerNight: 450, isSuperhost: true },
  { id: 4, name: 'Tropical Paradise Resort', imageUrl: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80', type: 'Resort', location: 'Bora Bora, French Polynesia', rating: 4.8, reviews: 350, pricePerNight: 980, isSuperhost: false },
];

// --- REUSABLE COMPONENTS ---

interface GuestSelectorProps {
  guests: GuestCount;
  setGuests: React.Dispatch<React.SetStateAction<GuestCount>>;
  onClose: () => void;
}

const GuestSelector: React.FC<GuestSelectorProps> = ({ guests, setGuests, onClose }) => {
  const selectorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectorRef.current && !selectorRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  const handleUpdateGuests = (type: keyof GuestCount, delta: number) => {
    setGuests(prev => ({
      ...prev,
      [type]: Math.max(0, prev[type] + delta)
    }));
  };

  return (
    <div ref={selectorRef} className="absolute top-full mt-2 w-72 bg-white rounded-xl shadow-lg border border-gray-200 p-4 z-50">
      <div className="flex justify-between items-center mb-4">
        <div>
          <p className="font-semibold">Adults</p>
          <p className="text-sm text-gray-500">Ages 13 or above</p>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => handleUpdateGuests('adults', -1)} disabled={guests.adults <= 1} className="p-1.5 rounded-full border border-gray-300 disabled:opacity-50 hover:border-gray-500 transition-colors" aria-label="Decrement adults"><Minus size={16} /></button>
          <span className="w-4 text-center">{guests.adults}</span>
          <button onClick={() => handleUpdateGuests('adults', 1)} className="p-1.5 rounded-full border border-gray-300 hover:border-gray-500 transition-colors" aria-label="Increment adults"><Plus size={16} /></button>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <div>
          <p className="font-semibold">Children</p>
          <p className="text-sm text-gray-500">Ages 2-12</p>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => handleUpdateGuests('children', -1)} disabled={guests.children === 0} className="p-1.5 rounded-full border border-gray-300 disabled:opacity-50 hover:border-gray-500 transition-colors" aria-label="Decrement children"><Minus size={16} /></button>
          <span className="w-4 text-center">{guests.children}</span>
          <button onClick={() => handleUpdateGuests('children', 1)} className="p-1.5 rounded-full border border-gray-300 hover:border-gray-500 transition-colors" aria-label="Increment children"><Plus size={16} /></button>
        </div>
      </div>
    </div>
  );
};

const BookingForm: React.FC = () => {
  const [location, setLocation] = useState<string>('');
  const [checkIn, setCheckIn] = useState<string>('');
  const [checkOut, setCheckOut] = useState<string>('');
  const [guests, setGuests] = useState<GuestCount>({ adults: 1, children: 0 });
  const [isGuestSelectorOpen, setIsGuestSelectorOpen] = useState<boolean>(false);

  const totalGuests = guests.adults + guests.children;
  const guestText = totalGuests > 0 ? `${totalGuests} guest${totalGuests > 1 ? 's' : ''}` : 'Add guests';

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle search logic here
    alert(`Searching for: \nLocation: ${location}\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nGuests: ${totalGuests}`);
  };

  return (
    <form onSubmit={handleSearch} className="bg-white rounded-full shadow-lg p-2 md:p-3 grid grid-cols-1 md:grid-cols-4 items-center gap-2 md:gap-0 relative max-w-4xl mx-auto ring-1 ring-gray-200/50">
      <div className="relative w-full">
        <label htmlFor="location" className="absolute -top-2 left-9 text-xs font-bold text-gray-700 bg-white px-1">Where</label>
        <div className="flex items-center w-full">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              id="location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Search destinations"
              className="w-full pl-10 pr-4 py-3 rounded-full bg-transparent focus:outline-none focus:ring-2 focus:ring-rose-500"
              required
            />
        </div>
      </div>
      <div className="flex w-full md:divide-x md:divide-gray-200">
        <div className="relative w-1/2">
          <label htmlFor="checkin" className="absolute -top-2 left-9 text-xs font-bold text-gray-700 bg-white px-1">Check in</label>
          <div className="flex items-center w-full">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input id="checkin" type="text" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} placeholder="Add dates" className="w-full pl-10 pr-4 py-3 bg-transparent focus:outline-none rounded-l-full md:rounded-none focus:ring-2 focus:ring-rose-500" onFocus={(e) => e.target.type='date'} onBlur={(e) => e.target.type='text'} />
          </div>
        </div>
        <div className="relative w-1/2">
          <label htmlFor="checkout" className="absolute -top-2 left-9 text-xs font-bold text-gray-700 bg-white px-1">Check out</label>
           <div className="flex items-center w-full">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input id="checkout" type="text" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} placeholder="Add dates" className="w-full pl-10 pr-4 py-3 bg-transparent focus:outline-none rounded-r-full md:rounded-none focus:ring-2 focus:ring-rose-500" onFocus={(e) => e.target.type='date'} onBlur={(e) => e.target.type='text'} />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between md:pl-2">
        <div className="relative w-full" >
          <label htmlFor="guests" className="absolute -top-2 left-9 text-xs font-bold text-gray-700 bg-white px-1">Who</label>
          <button id="guests" type="button" onClick={() => setIsGuestSelectorOpen(!isGuestSelectorOpen)} className="flex items-center w-full text-left pl-10 pr-4 py-3 rounded-full bg-transparent focus:outline-none focus:ring-2 focus:ring-rose-500">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <span className={totalGuests > 0 ? 'text-gray-800' : 'text-gray-500'}>{guestText}</span>
          </button>
          {isGuestSelectorOpen && <GuestSelector guests={guests} setGuests={setGuests} onClose={() => setIsGuestSelectorOpen(false)} />}
        </div>
        <button type="submit" className="bg-rose-500 text-white p-3 rounded-full hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-colors ml-2" aria-label="Search">
          <Search size={24} />
        </button>
      </div>
    </form>
  );
};

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 text-rose-500">
            <Hotel size={32} />
            <span className="text-2xl font-bold hidden sm:block">air-stay</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center bg-white border border-gray-200 rounded-full shadow-sm px-1 py-1 text-sm font-medium">
            <a href="#" className="px-4 py-2 text-gray-700 rounded-full hover:bg-gray-100">Stays</a>
            <a href="#" className="px-4 py-2 text-gray-700 rounded-full hover:bg-gray-100">Experiences</a>
            <a href="#" className="px-4 py-2 text-gray-700 rounded-full hover:bg-gray-100">Online Experiences</a>
          </nav>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            <a href="#" className="hidden md:block text-sm font-medium text-gray-700 hover:bg-gray-100 px-4 py-2 rounded-full">Become a host</a>
            <a href="#" className="hidden md:block text-gray-700 hover:bg-gray-100 p-2 rounded-full">
              <Globe size={20} />
            </a>
            <button className="flex items-center gap-2 border border-gray-300 rounded-full p-2 pl-3 hover:shadow-md transition-shadow" aria-label="Main navigation menu">
              <Menu size={20} className="text-gray-600"/>
              <div className="bg-gray-700 text-white rounded-full w-8 h-8 flex items-center justify-center">
                 <Users size={16} />
              </div>
            </button>
          </div>

          {/* Mobile menu button (can be implemented if needed) */}
        </div>
      </div>
    </header>
  );
};

const Hero: React.FC = () => {
  return (
    <section 
      className="relative bg-cover bg-center h-[500px] md:h-[600px] flex items-center justify-center text-white"
      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1562790351-d273a961e0e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80')` }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 text-center px-4 -mt-24 w-full">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">Find your next getaway</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 drop-shadow-md">Discover amazing places to stay and create unforgettable memories.</p>
        <div className="px-4">
          <BookingForm />
        </div>
      </div>
    </section>
  );
};

const Section: React.FC<{title: string, subtitle?: string, children: React.ReactNode}> = ({ title, subtitle, children }) => (
  <section className="py-12 md:py-16">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-left mb-8">
        <h2 className="text-3xl font-bold text-gray-800">{title}</h2>
        {subtitle && <p className="mt-2 text-lg text-gray-500">{subtitle}</p>}
      </div>
      {children}
    </div>
  </section>
);

const FeaturedDestinations: React.FC = () => (
  <Section title="Explore nearby">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {destinations.map((dest) => (
        <div key={dest.name} className="flex items-center gap-4 group cursor-pointer">
          <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
            <img src={dest.imageUrl} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 group-hover:text-rose-500 transition-colors">{dest.name}</h3>
            <p className="text-sm text-gray-500">4 hour drive</p>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

const PropertyTypeBrowser: React.FC = () => (
  <Section title="Browse by property type">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {propertyTypes.map(({ name, Icon }) => (
        <div key={name} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-rose-300 transition-all duration-300 cursor-pointer group">
          <Icon className="h-8 w-8 text-rose-500 mb-2 group-hover:scale-110 transition-transform" />
          <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
        </div>
      ))}
    </div>
  </Section>
);

const FeaturedPropertyCard: React.FC<{ property: Property }> = ({ property }) => (
  <div className="group cursor-pointer">
    <div className="relative overflow-hidden rounded-xl aspect-square">
      <img src={property.imageUrl} alt={property.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
      {property.isSuperhost && <div className="absolute top-3 left-3 bg-white/90 text-gray-800 text-xs font-bold px-2 py-1 rounded-full shadow-md">SUPERHOST</div>}
    </div>
    <div className="mt-3">
      <div className="flex justify-between items-start">
        <h3 className="font-semibold text-gray-800 leading-snug pr-2">{property.name}</h3>
        <div className="flex items-center flex-shrink-0">
          <Star className="h-4 w-4 text-yellow-500 fill-current" />
          <span className="ml-1 text-sm text-gray-600 font-medium">{property.rating.toFixed(1)}</span>
        </div>
      </div>
      <p className="text-sm text-gray-500 mt-1">{property.location}</p>
      <p className="mt-2"><span className="font-bold text-gray-800">${property.pricePerNight}</span> <span className="text-gray-600">night</span></p>
    </div>
  </div>
);

const FeaturedProperties: React.FC = () => (
  <Section title="Stays guests love" subtitle="Our highest-rated and most popular properties">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
      {properties.map((prop) => <FeaturedPropertyCard key={prop.id} property={prop} />)}
    </div>
  </Section>
);

const Footer: React.FC = () => (
  <footer className="bg-gray-50 border-t border-gray-200">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-800">Support</h4>
          <a href="#" className="block text-gray-600 hover:text-rose-500">Help Center</a>
          <a href="#" className="block text-gray-600 hover:text-rose-500">Safety information</a>
          <a href="#" className="block text-gray-600 hover:text-rose-500">Cancellation options</a>
        </div>
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-800">Community</h4>
          <a href="#" className="block text-gray-600 hover:text-rose-500">Community Forum</a>
          <a href="#" className="block text-gray-600 hover:text-rose-500">Against Discrimination</a>
        </div>
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-800">Hosting</h4>
          <a href="#" className="block text-gray-600 hover:text-rose-500">Become a host</a>
          <a href="#" className="block text-gray-600 hover:text-rose-500">Hosting resources</a>
          <a href="#" className="block text-gray-600 hover:text-rose-500">Host your home</a>
        </div>
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-800">About</h4>
          <a href="#" className="block text-gray-600 hover:text-rose-500">Newsroom</a>
          <a href="#" className="block text-gray-600 hover:text-rose-500">Careers</a>
          <a href="#" className="block text-gray-600 hover:text-rose-500">Investors</a>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Air-Stay, Inc. All rights reserved.</p>
        <div className="flex items-center gap-4 mt-4 sm:mt-0">
          <a href="#" aria-label="Twitter" className="hover:text-rose-500"><Twitter size={20} /></a>
          <a href="#" aria-label="Facebook" className="hover:text-rose-500"><Facebook size={20} /></a>
          <a href="#" aria-label="Instagram" className="hover:text-rose-500"><Instagram size={20} /></a>
        </div>
      </div>
    </div>
  </footer>
);

// --- MAIN APP COMPONENT ---

const App: React.FC = () => {
  return (
    <div className="bg-white text-gray-800 font-sans">
      <Header />
      <main>
        <Hero />
        <div className="bg-gray-50">
          <FeaturedDestinations />
        </div>
        <PropertyTypeBrowser />
        <div className="bg-gray-50">
          <FeaturedProperties />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
