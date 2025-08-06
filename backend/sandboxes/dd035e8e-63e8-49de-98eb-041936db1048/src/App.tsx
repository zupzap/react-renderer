import React, { useState, useEffect, useCallback, FC, FormEvent, ChangeEvent } from 'react';

// --- TYPE DEFINITIONS ---
interface Hotel {
  id: number;
  name: string;
  location: string;
  pricePerNight: number;
  rating: number;
  imageUrl: string;
  amenities: string[];
}

interface BookingDetails {
  destination: string;
  checkInDate: string;
  checkOutDate: string;
  guests: number;
}

// --- MOCK DATA & API ---
const mockHotels: Hotel[] = [
  {
    id: 1,
    name: 'Serene Coastal Retreat',
    location: 'Malibu, California',
    pricePerNight: 450,
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    amenities: ['Ocean View', 'Private Beach', 'Infinity Pool', 'Spa'],
  },
  {
    id: 2,
    name: 'Mountain Peak Lodge',
    location: 'Aspen, Colorado',
    pricePerNight: 380,
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    amenities: ['Ski-in/Ski-out', 'Hot Tub', 'Fireplace', 'Gym'],
  },
  {
    id: 3,
    name: 'Urban Oasis Hotel',
    location: 'New York, New York',
    pricePerNight: 320,
    rating: 4.6,
    imageUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbb5eb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    amenities: ['Rooftop Bar', 'City View', 'Concierge', 'Business Center'],
  },
  {
    id: 4,
    name: 'Desert Mirage Resort',
    location: 'Scottsdale, Arizona',
    pricePerNight: 290,
    rating: 4.7,
    imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    amenities: ['Lagoon Pool', 'Golf Course', 'Tennis Courts', 'Fine Dining'],
  },
    {
    id: 5,
    name: 'Lakeside Cabin Getaway',
    location: 'Lake Tahoe, Nevada',
    pricePerNight: 250,
    rating: 4.5,
    imageUrl: 'https://images.unsplash.com/photo-1473625247510-8ceb1760943f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    amenities: ['Lake Access', 'Kayaks', 'BBQ Grill', 'Pet Friendly'],
  },
  {
    id: 6,
    name: 'The Grand Capital',
    location: 'London, UK',
    pricePerNight: 410,
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    amenities: ['Historic Building', 'Afternoon Tea', 'Library', 'Fitness Center'],
  }
];

const fetchHotelsAPI = (details: BookingDetails): Promise<Hotel[]> => {
  console.log('Searching with details:', details);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.9) { // 10% chance of failure
        reject(new Error('Failed to fetch hotel data. Please try again later.'));
      } else {
        const filteredHotels = mockHotels.filter(hotel =>
          hotel.location.toLowerCase().includes(details.destination.toLowerCase())
        );
        resolve(filteredHotels);
      }
    }, 1500); // Simulate network delay
  });
};

// --- SVG ICON COMPONENTS ---
const CalendarIcon: FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const MapPinIcon: FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const UsersIcon: FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.184-1.268-.5-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.184-1.268.5-1.857m0 0a5.002 5.002 0 019 0m-9 0a5.002 5.002 0 00-9 0m9 0h-9m9 0a5 5 0 01-9 0" />
  </svg>
);

const StarIcon: FC<{ className?: string; isFilled?: boolean }> = ({ className, isFilled = true }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill={isFilled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={isFilled ? 0 : 1.5}>
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

const XIcon: FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

// --- UI COMPONENTS ---

interface BookingFormProps {
  bookingDetails: BookingDetails;
  onInputChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  error: string | null;
  isLoading: boolean;
}

const BookingForm: FC<BookingFormProps> = ({ bookingDetails, onInputChange, onSubmit, error, isLoading }) => {
  return (
    <div className="bg-white/10 backdrop-blur-lg p-6 md:p-8 rounded-xl shadow-2xl border border-white/20">
      <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
        <div className="lg:col-span-1">
          <label htmlFor="destination" className="block text-sm font-medium text-white/80 mb-1">Destination</label>
          <div className="relative">
            <MapPinIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              id="destination"
              name="destination"
              value={bookingDetails.destination}
              onChange={onInputChange}
              className="w-full bg-white/20 text-white placeholder-gray-300 border border-transparent focus:border-cyan-400 focus:ring-cyan-400 rounded-lg py-2 pl-10 pr-3 transition"
              placeholder="e.g., Malibu"
              required
            />
          </div>
        </div>
        
        <div>
          <label htmlFor="checkInDate" className="block text-sm font-medium text-white/80 mb-1">Check-in</label>
          <div className="relative">
            <CalendarIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="date"
              id="checkInDate"
              name="checkInDate"
              value={bookingDetails.checkInDate}
              onChange={onInputChange}
              min={new Date().toISOString().split('T')[0]}
              className="w-full bg-white/20 text-white placeholder-gray-300 border border-transparent focus:border-cyan-400 focus:ring-cyan-400 rounded-lg py-2 pl-10 pr-3 transition appearance-none"
              required
              aria-label="Check-in Date"
            />
          </div>
        </div>
        
        <div>
          <label htmlFor="checkOutDate" className="block text-sm font-medium text-white/80 mb-1">Check-out</label>
           <div className="relative">
            <CalendarIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="date"
              id="checkOutDate"
              name="checkOutDate"
              value={bookingDetails.checkOutDate}
              onChange={onInputChange}
              min={bookingDetails.checkInDate || new Date().toISOString().split('T')[0]}
              className="w-full bg-white/20 text-white placeholder-gray-300 border border-transparent focus:border-cyan-400 focus:ring-cyan-400 rounded-lg py-2 pl-10 pr-3 transition appearance-none"
              required
              aria-label="Check-out Date"
            />
          </div>
        </div>

        <div>
          <label htmlFor="guests" className="block text-sm font-medium text-white/80 mb-1">Guests</label>
           <div className="relative">
            <UsersIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="number"
              id="guests"
              name="guests"
              value={bookingDetails.guests}
              onChange={onInputChange}
              min="1"
              max="10"
              className="w-full bg-white/20 text-white placeholder-gray-300 border border-transparent focus:border-cyan-400 focus:ring-cyan-400 rounded-lg py-2 pl-10 pr-3 transition"
              required
            />
          </div>
        </div>

        <button type="submit" disabled={isLoading} className="w-full lg:col-span-1 bg-cyan-500 hover:bg-cyan-600 disabled:bg-cyan-800 disabled:cursor-not-allowed text-white font-bold py-2.5 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 transform hover:-translate-y-0.5">
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </form>
      {error && <p className="mt-4 text-center text-red-300 bg-red-900/50 p-3 rounded-lg">{error}</p>}
    </div>
  );
};

interface HotelCardProps {
  hotel: Hotel;
  onSelectHotel: (hotel: Hotel) => void;
}

const HotelCard: FC<HotelCardProps> = ({ hotel, onSelectHotel }) => (
  <div className="bg-white/5 backdrop-blur-md rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105 border border-white/10 flex flex-col">
    <img src={hotel.imageUrl} alt={`View of ${hotel.name}`} className="w-full h-48 object-cover" />
    <div className="p-5 flex flex-col flex-grow">
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-bold text-white">{hotel.name}</h3>
        <div className="flex items-center bg-cyan-500 text-white text-sm font-bold px-2 py-1 rounded-full ml-3">
          <StarIcon className="w-4 h-4 mr-1" />
          <span>{hotel.rating.toFixed(1)}</span>
        </div>
      </div>
      <p className="text-cyan-300 text-sm mt-1 flex items-center">
        <MapPinIcon className="w-4 h-4 mr-1.5"/> 
        {hotel.location}
      </p>
      <div className="my-4">
          <p className="text-sm text-gray-300">Amenities:</p>
          <div className="flex flex-wrap gap-2 mt-2">
              {hotel.amenities.slice(0, 4).map(amenity => (
                  <span key={amenity} className="bg-white/10 text-cyan-200 text-xs font-medium px-2.5 py-1 rounded-full">{amenity}</span>
              ))}
          </div>
      </div>
      <div className="mt-auto pt-4 border-t border-white/10 flex justify-between items-center">
        <div>
            <span className="text-2xl font-bold text-white">${hotel.pricePerNight}</span>
            <span className="text-gray-300 text-sm">/night</span>
        </div>
        <button 
            onClick={() => onSelectHotel(hotel)}
            aria-label={`Book a stay at ${hotel.name}`}
            className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-2 px-5 rounded-lg transition-colors duration-300 shadow-md hover:shadow-cyan-500/40">
          Book Now
        </button>
      </div>
    </div>
  </div>
);

interface SearchResultsProps {
  hotels: Hotel[];
  isLoading: boolean;
  onSelectHotel: (hotel: Hotel) => void;
}

const SearchResults: FC<SearchResultsProps> = ({ hotels, isLoading, onSelectHotel }) => {
  if (isLoading) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-md rounded-xl shadow-lg overflow-hidden border border-white/10 animate-pulse">
                    <div className="w-full h-48 bg-gray-600/50"></div>
                    <div className="p-5">
                        <div className="h-6 rounded bg-gray-600/50 w-3/4 mb-2"></div>
                        <div className="h-4 rounded bg-gray-600/50 w-1/2 mb-4"></div>
                        <div className="h-4 rounded bg-gray-600/50 w-full mb-2"></div>
                        <div className="h-4 rounded bg-gray-600/50 w-5/6"></div>
                        <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center">
                           <div className="h-8 rounded bg-gray-600/50 w-1/3"></div>
                           <div className="h-10 rounded-lg bg-gray-600/50 w-1/3"></div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
  }

  if (hotels.length === 0) {
    return (
      <div className="text-center py-16 px-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
        <h2 className="text-2xl font-semibold text-white">No Hotels Found</h2>
        <p className="text-gray-300 mt-2">Try adjusting your search criteria or explore our featured destinations.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {hotels.map(hotel => (
        <HotelCard key={hotel.id} hotel={hotel} onSelectHotel={onSelectHotel} />
      ))}
    </div>
  );
};

interface BookingModalProps {
    hotel: Hotel | null;
    onClose: () => void;
    onConfirm: () => void;
}

const BookingModal: FC<BookingModalProps> = ({ hotel, onClose, onConfirm }) => {
    if (!hotel) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            onClick={onClose}
        >
            <div 
                className="bg-slate-800 border border-cyan-500/30 rounded-2xl shadow-2xl w-full max-w-lg text-white transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 border-b border-slate-700 flex justify-between items-center">
                    <h2 id="booking-modal-title" className="text-2xl font-bold text-cyan-300">Confirm Your Booking</h2>
                    <button 
                        onClick={onClose} 
                        className="text-gray-400 hover:text-white transition-colors p-1 rounded-full hover:bg-slate-700"
                        aria-label="Close confirmation modal"
                    >
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>
                <div className="p-6">
                    <p className="text-lg mb-2">You are about to book a stay at:</p>
                    <h3 className="text-3xl font-extrabold text-white mb-1">{hotel.name}</h3>
                    <p className="text-cyan-400 flex items-center gap-2"><MapPinIcon className="w-5 h-5" /> {hotel.location}</p>
                    <div className="mt-6 bg-slate-700/50 p-4 rounded-lg space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-300">Price per night:</span>
                            <span className="font-semibold text-lg">${hotel.pricePerNight}</span>
                        </div>
                         <div className="flex justify-between items-center">
                            <span className="text-gray-300">Rating:</span>
                            <span className="font-semibold text-lg flex items-center gap-1.5">{hotel.rating} <StarIcon className='w-5 h-5 text-cyan-400' /></span>
                        </div>
                    </div>
                    <p className="text-sm text-gray-400 mt-6">A confirmation email will be sent to your address upon booking. This is a demo application.</p>
                </div>
                <div className="p-6 bg-slate-900/50 rounded-b-2xl flex justify-end gap-4">
                    <button 
                        onClick={onClose}
                        className="px-6 py-2 rounded-lg text-white bg-slate-600 hover:bg-slate-500 transition-colors"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={onConfirm}
                        className="px-6 py-2 rounded-lg text-slate-900 font-bold bg-cyan-400 hover:bg-cyan-300 transition-colors shadow-lg hover:shadow-cyan-400/30"
                    >
                        Confirm Booking
                    </button>
                </div>
            </div>
        </div>
    );
}

// --- MAIN APP COMPONENT ---
const App: FC = () => {
  const [bookingDetails, setBookingDetails] = useState<BookingDetails>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dayAfterTomorrow = new Date();
    dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 2);

    return {
        destination: '',
        checkInDate: tomorrow.toISOString().split('T')[0],
        checkOutDate: dayAfterTomorrow.toISOString().split('T')[0],
        guests: 2,
    };
  });
  
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);

  useEffect(() => {
    // Initial load with some featured hotels
    setIsLoading(true);
    setTimeout(() => {
      setHotels(mockHotels.slice(0,3));
      setIsLoading(false);
    }, 1000)
  }, []);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setError(null);
    setBookingDetails(prev => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value, 10) : value,
    }));
  };

  const handleSearch = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (new Date(bookingDetails.checkOutDate) <= new Date(bookingDetails.checkInDate)) {
      setError('Check-out date must be after check-in date.');
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    try {
      const results = await fetchHotelsAPI(bookingDetails);
      setHotels(results);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
      setHotels([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHotel = useCallback((hotel: Hotel) => {
    setSelectedHotel(hotel);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedHotel(null);
  }, []);

  const handleConfirmBooking = useCallback(() => {
    if(!selectedHotel) return;
    alert(`Booking confirmed for ${selectedHotel.name}! (This is a demo)`);
    setSelectedHotel(null);
  }, [selectedHotel]);

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
      <header 
        className="min-h-[50vh] md:min-h-[60vh] bg-cover bg-center bg-no-repeat p-8 flex flex-col justify-center items-center text-center relative"
        style={{backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 1)), url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1160&q=80')`}}
      >
        <div className="max-w-4xl w-full">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white drop-shadow-lg leading-tight">
            Find Your Perfect Stay
          </h1>
          <p className="mt-4 text-lg md:text-xl text-cyan-200/90 max-w-2xl mx-auto drop-shadow-md">
            Book from our exclusive collection of luxury hotels and resorts around the globe.
          </p>
          <div className="mt-10">
            <BookingForm 
              bookingDetails={bookingDetails}
              onInputChange={handleInputChange}
              onSubmit={handleSearch}
              error={error}
              isLoading={isLoading && hasSearched}
            />
          </div>
        </div>
      </header>

      <main className="p-8 md:p-12 lg:p-16 max-w-7xl mx-auto">
        <section aria-labelledby="search-results-title">
           <h2 id="search-results-title" className="text-3xl font-bold mb-8 text-cyan-100">
            {hasSearched ? 'Search Results' : 'Featured Stays'}
           </h2>
           <SearchResults hotels={hotels} isLoading={isLoading} onSelectHotel={handleSelectHotel} />
        </section>
      </main>

      <footer className="text-center py-8 text-slate-400 border-t border-slate-800">
        <p>&copy; {new Date().getFullYear()} StayHub. All rights reserved. A React & Tailwind CSS Demo.</p>
      </footer>

      <BookingModal hotel={selectedHotel} onClose={handleCloseModal} onConfirm={handleConfirmBooking} />
    </div>
  );
};

export default App;
