import React, { useState, useMemo } from 'react';
import { Menu, X, Search, Globe, UserCircle, Hotel, Star, Heart, Wifi, ParkingCircle, Utensils, Tv, Wind, Minus, Plus, Calendar, Users, ChevronUp, ChevronDown, Award } from 'lucide-react';

// --- TYPE DEFINITIONS ---
interface HotelData {
  id: number;
  name: string;
  location: string;
  image: string;
  rating: number;
  reviews: number;
  pricePerNight: number;
  isSuperhost?: boolean;
  type: string;
}

interface FilterCategory {
  name: string;
  icon: React.ElementType;
}

// --- MOCK DATA ---
const mockHotels: HotelData[] = [
  { id: 1, name: 'Lakeside Villa with Private Pool', location: 'Como, Italy', image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', rating: 4.98, reviews: 125, pricePerNight: 450, isSuperhost: true, type: 'Villas' },
  { id: 2, name: 'Urban Loft in City Center', location: 'Tokyo, Japan', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbb5ed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', rating: 4.85, reviews: 210, pricePerNight: 180, type: 'Apartments' },
  { id: 3, name: 'Cozy Mountain Chalet', location: 'Aspen, Colorado', image: 'https://images.unsplash.com/photo-1559738362-10a8d290bd9b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', rating: 4.92, reviews: 88, pricePerNight: 320, isSuperhost: true, type: 'Cabins' },
  { id: 4, name: 'Beachfront Bungalow', location: 'Maldives', image: 'https://images.unsplash.com/photo-1583765279255-28c7446a8044?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', rating: 4.99, reviews: 340, pricePerNight: 600, type: 'Villas' },
  { id: 5, name: 'Modern Downtown Apartment', location: 'New York, USA', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', rating: 4.76, reviews: 150, pricePerNight: 250, type: 'Apartments' },
  { id: 6, name: 'Secluded Forest Cabin', location: 'Black Forest, Germany', image: 'https://images.unsplash.com/photo-1505873242700-f289a29e1e0f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1176&q=80', rating: 4.88, reviews: 95, pricePerNight: 210, isSuperhost: true, type: 'Cabins' },
  { id: 7, name: 'Luxury Penthouse with Rooftop', location: 'Dubai, UAE', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', rating: 5.0, reviews: 50, pricePerNight: 800, type: 'Apartments' },
  { id: 8, name: 'Historic Riad in Marrakech', location: 'Marrakech, Morocco', image: 'https://images.unsplash.com/photo-1549922245-095c19759972?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80', rating: 4.91, reviews: 180, pricePerNight: 150, isSuperhost: true, type: 'Villas' },
];

const filterCategories: FilterCategory[] = [
  { name: 'All', icon: Hotel },
  { name: 'Villas', icon: Home },
  { name: 'Apartments', icon: Building2 },
  { name: 'Cabins', icon: TreePine },
  { name: 'Beachfront', icon: Waves },
];

// Re-export icons that were not used in `filterCategories` but are needed by components
const Building2 = Utensils; // Placeholder to prevent unused variable error
const TreePine = Tv; // Placeholder
const Waves = Wind; // Placeholder

// --- REUSABLE HELPER COMPONENTS ---

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 text-rose-500" aria-label="StayHub homepage">
            <Hotel size={32} />
            <span className="text-2xl font-bold hidden sm:block">StayHub</span>
          </a>

          {/* Search Bar */}
          <div className="hidden md:flex items-center border rounded-full shadow-sm hover:shadow-md transition w-full max-w-lg">
            <input type="text" placeholder="Search destinations" className="flex-grow pl-6 pr-2 py-2.5 bg-transparent outline-none" />
            <span className="border-l h-6"></span>
            <input type="text" placeholder="Check in" className="w-28 px-4 py-2.5 bg-transparent outline-none" onFocus={(e) => e.target.type = 'date'} onBlur={(e) => e.target.type = 'text'}/>
            <span className="border-l h-6"></span>
            <input type="text" placeholder="Check out" className="w-28 px-4 py-2.5 bg-transparent outline-none" onFocus={(e) => e.target.type = 'date'} onBlur={(e) => e.target.type = 'text'}/>
            <button className="bg-rose-500 text-white p-2.5 rounded-full m-1.5 hover:bg-rose-600 transition-colors" aria-label="Search">
              <Search size={16} />
            </button>
          </div>

          {/* Right Side - User Menu */}
          <div className="flex items-center gap-4">
            <a href="#" className="hidden lg:block font-semibold hover:bg-gray-100 rounded-full px-4 py-2.5 transition-colors">Become a host</a>
            <button aria-label="Choose a language" className="hidden lg:block hover:bg-gray-100 rounded-full p-2.5 transition-colors">
                <Globe size={20} />
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center gap-2 border rounded-full p-2 hover:shadow-md transition"
              aria-expanded={isMenuOpen}
              aria-controls="user-menu"
            >
              <Menu size={20} className="text-gray-600"/>
              <UserCircle size={24} className="text-gray-600"/>
            </button>
          </div>
        </div>
        {/* Mobile Search Icon */}
        <div className="md:hidden mt-3">
           <button className="w-full flex items-center border rounded-full shadow-sm p-2">
              <Search size={20} className="mx-3 text-gray-700" />
              <div className="text-left">
                <p className="font-semibold">Anywhere</p>
                <p className="text-xs text-gray-500">Any week &bull; Add guests</p>
              </div>
           </button>
        </div>
      </div>
    </header>
  );
};

interface FilterBarProps {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ activeFilter, setActiveFilter }) => {
  return (
    <nav className="sticky top-[77px] md:top-[68px] bg-white/95 backdrop-blur-sm z-40 border-b">
        <div className="container mx-auto px-4">
            <div className="flex gap-4 sm:gap-8 overflow-x-auto py-3 no-scrollbar">
                {filterCategories.map((category) => (
                    <button 
                        key={category.name}
                        onClick={() => setActiveFilter(category.name)}
                        className={`flex flex-col items-center gap-1.5 flex-shrink-0 text-gray-600 hover:text-black transition-colors pb-2 group ${activeFilter === category.name ? 'text-black' : ''}`}
                        aria-pressed={activeFilter === category.name}
                    >
                        <category.icon size={24} strokeWidth={activeFilter === category.name ? 2.5 : 2} />
                        <span className={`text-xs font-semibold whitespace-nowrap`}>{category.name}</span>
                        <div className={`w-full h-0.5 mt-1 ${activeFilter === category.name ? 'bg-black' : 'bg-transparent group-hover:bg-gray-300'}`}></div>
                    </button>
                ))}
            </div>
        </div>
    </nav>
  );
};

interface HotelCardProps {
  hotel: HotelData;
}

const HotelCard: React.FC<HotelCardProps> = ({ hotel }) => {
  return (
    <div className="w-full group">
        <div className="relative">
            <img src={hotel.image} alt={hotel.name} className="w-full h-64 object-cover rounded-xl" />
            <button className="absolute top-3 right-3 text-white hover:text-rose-500 transition-colors" aria-label="Add to favorites">
                <Heart size={24} className="drop-shadow-lg" fill="rgba(0,0,0,0.5)"/>
            </button>
            {hotel.isSuperhost && (
                <div className="absolute top-3 left-3 bg-white/90 text-gray-900 rounded-full px-3 py-1 text-xs font-bold flex items-center gap-1">
                    <Award size={14} className="text-rose-500" /> Superhost
                </div>
            )}
        </div>
        <div className="mt-2 p-1">
            <div className="flex justify-between items-start">
                <h3 className="font-semibold text-gray-800 truncate pr-2">{hotel.name}</h3>
                <div className="flex items-center gap-1 flex-shrink-0">
                    <Star size={16} className="text-yellow-500" fill="currentColor"/>
                    <span className="text-sm text-gray-700 font-medium">{hotel.rating.toFixed(2)}</span>
                </div>
            </div>
            <p className="text-gray-500 text-sm">{hotel.location}</p>
            <p className="mt-1">
                <span className="font-bold text-gray-800">${hotel.pricePerNight}</span>
                <span className="text-gray-600"> night</span>
            </p>
        </div>
    </div>
  );
};

interface BookingPanelProps {
    pricePerNight: number;
    rating: number;
    reviews: number;
}

const BookingPanel: React.FC<BookingPanelProps> = ({ pricePerNight, rating, reviews }) => {
    const [guests, setGuests] = useState(1);
    const [showGuestSelector, setShowGuestSelector] = useState(false);
    const nights = 5; // Static value for demonstration
    const serviceFee = 50;
    const taxes = 112;
    const total = (pricePerNight * nights * guests) + serviceFee + taxes;

    const handleAddGuest = () => setGuests(prev => Math.min(prev + 1, 10));
    const handleRemoveGuest = () => setGuests(prev => Math.max(1, prev - 1));

    return (
        <div className="sticky top-28 hidden lg:block w-full max-w-sm ml-auto">
            <div className="border rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-baseline mb-4">
                    <div>
                        <span className="text-2xl font-bold">${pricePerNight}</span>
                        <span className="text-gray-600"> night</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Star size={14} className="text-yellow-500" fill="currentColor" />
                        <span className="font-semibold">{rating.toFixed(2)}</span>
                        <span className="text-gray-500 text-sm">({reviews} reviews)</span>
                    </div>
                </div>
                
                <div className="border rounded-lg">
                    <div className="grid grid-cols-2">
                        <div className="p-3 border-b border-r">
                            <label htmlFor="checkin" className="block text-xs font-bold uppercase">Check-in</label>
                            <input id="checkin" type="date" className="w-full text-sm bg-transparent outline-none" defaultValue="2023-10-26"/>
                        </div>
                        <div className="p-3 border-b">
                            <label htmlFor="checkout" className="block text-xs font-bold uppercase">Checkout</label>
                            <input id="checkout" type="date" className="w-full text-sm bg-transparent outline-none" defaultValue="2023-10-31"/>
                        </div>
                    </div>
                    <div className="p-3 relative">
                        <button onClick={() => setShowGuestSelector(!showGuestSelector)} className="w-full flex justify-between items-center" aria-haspopup="true" aria-expanded={showGuestSelector}>
                            <div>
                                <span className="block text-xs font-bold uppercase">Guests</span>
                                <span className="text-sm text-gray-700">{guests} guest{guests > 1 ? 's' : ''}</span>
                            </div>
                            {showGuestSelector ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </button>
                        {showGuestSelector && (
                            <div className="absolute top-full right-0 bg-white shadow-lg rounded-lg p-4 mt-2 w-64 border z-10">
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold">Adults</span>
                                    <div className="flex items-center gap-3">
                                        <button onClick={handleRemoveGuest} disabled={guests <= 1} className="w-8 h-8 border rounded-full text-gray-600 disabled:opacity-50 flex items-center justify-center hover:border-gray-900"><Minus size={16}/></button>
                                        <span>{guests}</span>
                                        <button onClick={handleAddGuest} disabled={guests >= 10} className="w-8 h-8 border rounded-full text-gray-600 disabled:opacity-50 flex items-center justify-center hover:border-gray-900"><Plus size={16}/></button>
                                    </div>
                                </div>
                                <p className="text-xs text-gray-500 mt-2">Max 10 guests.</p>
                            </div>
                        )}
                    </div>
                </div>

                <button className="w-full bg-rose-500 text-white font-bold py-3 rounded-lg mt-4 hover:bg-rose-600 transition-all transform hover:scale-105">
                    Reserve
                </button>

                <p className="text-center text-sm text-gray-500 mt-3">You won't be charged yet</p>

                <div className="mt-6 space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="underline text-gray-700">${pricePerNight} x {nights} nights x {guests} guest{guests > 1 ? 's' : ''}</span>
                        <span>${pricePerNight * nights * guests}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="underline text-gray-700">Service fee</span>
                        <span>${serviceFee}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="underline text-gray-700">Taxes</span>
                        <span>${taxes}</span>
                    </div>
                </div>
                <div className="border-t mt-4 pt-4 flex justify-between font-bold">
                    <span>Total</span>
                    <span>${total}</span>
                </div>
            </div>
        </div>
    );
}

const Footer: React.FC = () => {
  return (
    <footer className="border-t mt-16 bg-gray-50">
      <div className="container mx-auto px-4 py-8 text-sm text-gray-600">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>© 2023 StayHub, Inc. &middot; <a href="#" className="hover:underline">Terms</a> &middot; <a href="#" className="hover:underline">Sitemap</a> &middot; <a href="#" className="hover:underline">Privacy</a></div>
          <div className="flex items-center gap-4">
            <Globe size={18} />
            <span className="font-semibold">English (US)</span>
            <span className="font-semibold">$ USD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// --- MAIN APP COMPONENT ---
const App: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredHotels = useMemo(() => {
    if (activeFilter === 'All') {
      return mockHotels;
    }
    return mockHotels.filter(hotel => hotel.type === activeFilter);
  }, [activeFilter]);

  const featuredHotel = mockHotels[0];

  return (
    <div className="bg-white min-h-screen font-sans text-gray-900">
      <Header />
      <FilterBar activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Hotel Listings */}
          <div className="w-full lg:w-2/3">
            {filteredHotels.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
                {filteredHotels.map(hotel => (
                  <HotelCard key={hotel.id} hotel={hotel} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <h2 className="text-2xl font-bold">No results</h2>
                <p className="text-gray-500 mt-2">Try changing your filters or searching for something else.</p>
              </div>
            )}
          </div>

          {/* Sticky Booking Panel */}
          <div className="w-full lg:w-1/3">
            <BookingPanel 
                pricePerNight={featuredHotel.pricePerNight}
                rating={featuredHotel.rating}
                reviews={featuredHotel.reviews}
            />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
