import React, { useState, useEffect, useRef, FC, useCallback } from 'react';

// --- TYPE DEFINITIONS ---
interface GuestCounts {
  adults: number;
  children: number;
  infants: number;
}

interface Review {
  id: number;
  author: string;
  avatar: string;
  date: string;
  rating: number;
  text: string;
}

interface PropertyData {
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
  hostName: string;
  guests: number;
  bedrooms: number;
  beds: number;
  baths: number;
  pricePerNight: number;
  cleaningFee: number;
  serviceFee: number;
  description: string;
  highlights: { icon: React.ReactNode; title: string; subtitle: string }[];
  amenities: string[];
  images: string[];
  reviews: Review[];
}

// --- MOCK DATA ---
const mockPropertyData: PropertyData = {
  title: 'Secluded Treehouse Getaway',
  location: 'Atlanta, Georgia, United States',
  rating: 4.98,
  reviewCount: 403,
  hostName: 'Katie & Peter',
  guests: 2,
  bedrooms: 1,
  beds: 1,
  baths: 1,
  pricePerNight: 389,
  cleaningFee: 85,
  serviceFee: 68,
  description: 'Escape the city and stay in our renowned, secluded treehouse. A perfect spot for couples to relax and reconnect with nature. The space consists of three separate areas connected by rope bridges and offers a unique, magical experience.',
  highlights: [
    { icon: <DoorOpenIcon />, title: 'Self check-in', subtitle: 'Check yourself in with the lockbox.' },
    { icon: <SparklesIcon />, title: 'Sparkling clean', subtitle: '15 recent guests said this place was sparkling clean.' },
    { icon: <MapPinIcon />, title: 'Great location', subtitle: '95% of recent guests gave the location a 5-star rating.' },
  ],
  amenities: ['Wifi', 'Kitchen', 'Free parking', 'Heating', 'Air conditioning', 'Dedicated workspace', 'Hair dryer', 'Shampoo'],
  images: [
    'https://images.unsplash.com/photo-1542361258-d936996353b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80',
    'https://images.unsplash.com/photo-1594411446624-1a35a7a1b02b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80',
    'https://images.unsplash.com/photo-1618221595085-b34739aa757a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80',
    'https://images.unsplash.com/photo-1594411446739-9a7a9a1b1e3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80',
    'https://images.unsplash.com/photo-1600210492493-41c641408a28?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80',
  ],
  reviews: [
    { id: 1, author: 'Michael', avatar: 'https://randomuser.me/api/portraits/men/32.jpg', date: 'August 2023', rating: 5, text: 'Absolutely magical experience. The attention to detail is stunning. Will be back!' },
    { id: 2, author: 'Jessica', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', date: 'July 2023', rating: 5, text: 'This was a dream. So peaceful and beautiful. The hosts were incredibly welcoming.' },
  ],
};

// --- SVG ICONS ---
const StarIcon: FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.007z" clipRule="evenodd" /></svg>;
const SearchIcon: FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 100 13.5 6.75 6.75 0 000-13.5zM2.25 10.5a8.25 8.25 0 1114.59 5.28l4.69 4.69a.75.75 0 11-1.06 1.06l-4.69-4.69A8.25 8.25 0 012.25 10.5z" clipRule="evenodd" /></svg>;
const GlobeAltIcon: FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M12.75 1.5a.75.75 0 01.75.75v.518a12.012 12.012 0 019.123 3.954c.422.422.422 1.102 0 1.524a12.012 12.012 0 01-9.123 3.954v.518a.75.75 0 01-1.5 0v-.518A12.012 12.012 0 012.877 8.24c-.422-.422-.422-1.102 0-1.524A12.012 12.012 0 0112 2.768v-.518a.75.75 0 01.75-.75zM12 6a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" /><path d="M12 7.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM2.25 12a12.03 12.03 0 014.167-8.814 13.52 13.52 0 00-3.923 8.814 13.52 13.52 0 003.923 8.814A12.03 12.03 0 012.25 12zM21.75 12c0 3.396-1.356 6.46-3.533 8.814a13.52 13.52 0 003.923-8.814 13.52 13.52 0 00-3.923-8.814C20.394 5.54 21.75 8.604 21.75 12z" /></svg>;
const Bars3Icon: FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>;
const UserCircleIcon: FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const ShareIcon: FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.186 2.25 2.25 0 00-3.933 2.186z" /></svg>;
const HeartIcon: FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>;
const ChevronDownIcon: FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" /></svg>;
const ChevronUpIcon: FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}><path fillRule="evenodd" d="M14.77 12.79a.75.75 0 01-1.06-.02L10 8.832 6.29 12.77a.75.75 0 11-1.08-1.04l4.25-4.5a.75.75 0 011.08 0l4.25 4.5a.75.75 0 01-.02 1.06z" clipRule="evenodd" /></svg>;
const PlusIcon: FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}><path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" /></svg>;
const MinusIcon: FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}><path fillRule="evenodd" d="M4 10a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H4.75A.75.75 0 014 10z" clipRule="evenodd" /></svg>;
const DoorOpenIcon: FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5V6.75a4.5 4.5 0 119 0v3.75M3.75 21.75h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H3.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>;
const SparklesIcon: FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM18 15.75l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 18l-1.035.259a3.375 3.375 0 00-2.456 2.456L18 21.75l-.259-1.035a3.375 3.375 0 00-2.456-2.456L14.25 18l1.035-.259a3.375 3.375 0 002.456-2.456z" /></svg>;
const MapPinIcon: FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>;


// --- UI COMPONENTS ---

const Header: FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex-shrink-0" aria-label="Airbnb homepage">
            <svg viewBox="0 0 1000 1000" role="presentation" aria-hidden="true" focusable="false" className="h-8 w-auto text-pink-600 block" style={{fill: 'currentcolor'}}><path d="m499.3 736.7c-51-64-81-120.1-91-168.1-10-39-6-70 11-93 18-27 45-40 80-40s62 13 80 40c17 23 21 54 11 93-11 49-41 105-91 168.1zm362.2 43.2c-11-12.9-25-23.9-40-33.2-67-40-144-64-222-64-58 0-111 9-160 26-48 16-92 38-128 67-13 11-23 23-30 36-24 45-30 96-18 146s35 93 68 126c11 11 22 20 35 29 113 79 252 121 393 121 141 0 280-42 393-121 13-9 24-18 35-29 33-33 55-76 68-126s6-101-18-146zm-362.2 182.1c-12-1-23-3-35-5-12-3-24-6-35-10-11-5-21-10-31-16-21-12-40-27-57-44-18-18-32-38-44-61-12-23-20-47-24-72s-4-51 0-76c3-26 10-50 21-73 11-23 25-45 43-64 35-40 82-62 134-62s99 22 134 62c18 19 32 41 43 64 11 23 18 47 21 73s4 51 0 76c-4 25-12 49-24 72-12 23-26 43-44 61-17 17-36 32-57 44-10 6-20 11-31 16-11 4-23 7-35 10-12 2-23 4-35 5zm-2-581c19-20 44-31 74-31s55 11 74 31c15 16 23 36 26 58 8 61 24 111 48 152 24 41 55 76 92 104 38 28 82 43 131 43s93-15 131-43c37-28 68-63 92-104 24-41 40-91 48-152 3-22 11-42 26-58 19-20 44-31 74-31s55 11 74 31c19 20 30 46 30 76s-11 56-30 76c-19 20-45 31-74 31-23 0-44-7-62-20-2-2-4-3-6-5-3-3-6-6-8-9-11-18-22-38-32-59-2-5-4-9-7-14-3-4-5-8-8-12-25-30-53-54-85-70-32-16-68-24-105-24s-73 8-105 24c-32 16-60 40-85 70-3 4-5 8-8 12-3 5-5 9-7 14-10 21-21 41-32 59-2 3-4 6-6 8-3 3-5 6-8 9-18 13-39 20-62 20-29 0-55-11-74-31-19-20-30-46-30-76s11-56 30-76z
"/></svg>
          </a>
          
          {/* Search */}
          <div className="hidden md:block">
            <div className="flex items-center border border-gray-200 rounded-full shadow-sm py-2 px-4">
              <div className="font-semibold px-4">Anywhere</div>
              <div className="border-l border-gray-300 h-6"></div>
              <div className="font-semibold px-4">Any week</div>
              <div className="border-l border-gray-300 h-6"></div>
              <div className="text-gray-500 px-4">Add guests</div>
              <button className="bg-pink-600 text-white rounded-full p-2 ml-2 hover:bg-pink-700" aria-label="Search">
                <SearchIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-2">
            <a href="#" className="hidden lg:block font-semibold py-3 px-4 rounded-full hover:bg-gray-100">Become a host</a>
            <button className="p-3 rounded-full hover:bg-gray-100" aria-label="Choose a language">
              <GlobeAltIcon className="h-5 w-5" />
            </button>
            <div className="flex items-center border border-gray-300 rounded-full p-2 space-x-2 shadow-sm hover:shadow-md transition-shadow">
              <Bars3Icon className="h-5 w-5 text-gray-600" />
              <UserCircleIcon className="h-8 w-8 text-gray-500" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const PhotoGallery: FC<{ images: string[] }> = ({ images }) => {
  if (!images || images.length < 5) {
    return <div>Not enough images to display gallery.</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-2 mt-6 h-[50vh] max-h-[550px]">
      <div className="md:col-span-2 md:row-span-2 rounded-l-xl overflow-hidden">
        <img src={images[0]} alt="Main property view" className="w-full h-full object-cover" />
      </div>
      <div className="overflow-hidden">
        <img src={images[1]} alt="Property detail 1" className="w-full h-full object-cover" />
      </div>
      <div className="rounded-tr-xl overflow-hidden">
        <img src={images[2]} alt="Property detail 2" className="w-full h-full object-cover" />
      </div>
      <div className="overflow-hidden">
        <img src={images[3]} alt="Property detail 3" className="w-full h-full object-cover" />
      </div>
      <div className="rounded-br-xl overflow-hidden">
        <img src={images[4]} alt="Property detail 4" className="w-full h-full object-cover" />
      </div>
    </div>
  );
};

interface GuestSelectorProps {
  guests: GuestCounts;
  onGuestsChange: (newGuests: GuestCounts) => void;
  maxGuests: number;
}

const GuestSelector: FC<GuestSelectorProps> = ({ guests, onGuestsChange, maxGuests }) => {
  const totalGuests = guests.adults + guests.children;

  const handleUpdateGuests = (type: keyof GuestCounts, change: number) => {
    const currentCount = guests[type];
    const newCount = currentCount + change;

    if (newCount < 0) return;

    if (type === 'adults' && newCount < 1) return;
    if (type === 'infants' && newCount > 5) return;

    if (change > 0 && totalGuests >= maxGuests && (type === 'adults' || type === 'children')) {
      return;
    }

    onGuestsChange({ ...guests, [type]: newCount });
  };

  const GuestRow: FC<{ type: keyof GuestCounts; title: string; subtitle?: string;}> = ({ type, title, subtitle }) => (
    <div className="flex items-center justify-between py-4">
      <div>
        <h4 className="font-semibold text-gray-800">{title}</h4>
        {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
      </div>
      <div className="flex items-center space-x-3">
        <button
          onClick={() => handleUpdateGuests(type, -1)}
          disabled={guests[type] === (type === 'adults' ? 1 : 0)}
          className="w-8 h-8 rounded-full border border-gray-300 text-gray-500 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label={`Decrease ${type}`}
        >
          <MinusIcon className="h-4 w-4" />
        </button>
        <span className="text-lg w-6 text-center">{guests[type]}</span>
        <button
          onClick={() => handleUpdateGuests(type, 1)}
          disabled={(type === 'adults' || type === 'children') && totalGuests >= maxGuests}
          className="w-8 h-8 rounded-full border border-gray-300 text-gray-600 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label={`Increase ${type}`}
        >
          <PlusIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 p-4 z-20">
        <GuestRow type="adults" title="Adults" subtitle="Age 13+" />
        <div className="border-t border-gray-200"></div>
        <GuestRow type="children" title="Children" subtitle="Ages 2-12" />
        <div className="border-t border-gray-200"></div>
        <GuestRow type="infants" title="Infants" subtitle="Under 2" />
    </div>
  );
};

interface BookingPanelProps {
  property: PropertyData;
}

const BookingPanel: FC<BookingPanelProps> = ({ property }) => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState<GuestCounts>({ adults: 1, children: 0, infants: 0 });
  const [isGuestSelectorOpen, setIsGuestSelectorOpen] = useState(false);
  const guestSelectorRef = useRef<HTMLDivElement>(null);

  const totalGuests = guests.adults + guests.children;
  const numberOfNights = checkIn && checkOut ? (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 3600 * 24) : 0;
  
  const subtotal = property.pricePerNight * numberOfNights;
  const total = subtotal + property.cleaningFee + property.serviceFee;

  const handleToggleGuestSelector = () => setIsGuestSelectorOpen(prev => !prev);

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (guestSelectorRef.current && !guestSelectorRef.current.contains(event.target as Node)) {
        setIsGuestSelectorOpen(false);
    }
  }, []);

  useEffect(() => {
    if (isGuestSelectorOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isGuestSelectorOpen, handleClickOutside]);

  const handleReserve = () => {
    if (!checkIn || !checkOut || totalGuests === 0) {
      alert('Please select check-in, check-out dates and number of guests.');
      return;
    }
    if (numberOfNights <= 0) {
        alert('Check-out date must be after check-in date.');
        return;
    }
    alert(`Booking reserved!\nTotal: $${total.toFixed(2)} for ${numberOfNights} nights.`);
  };

  return (
    <div className="sticky top-28 w-full">
        <div className="border border-gray-300 rounded-xl p-6 shadow-xl">
            <div className="flex items-baseline space-x-2 mb-4">
                <span className="text-2xl font-bold">${property.pricePerNight}</span>
                <span className="text-gray-700">night</span>
            </div>

            <div className="grid grid-cols-2 gap-px border border-gray-400 rounded-lg">
                <div className="col-span-1">
                    <label htmlFor="checkin" className="block text-xs font-semibold uppercase p-2">Check-in</label>
                    <input type="date" id="checkin" value={checkIn} onChange={e => setCheckIn(e.target.value)} className="w-full p-2 border-none rounded-tl-lg focus:ring-0"/>
                </div>
                <div className="col-span-1">
                    <label htmlFor="checkout" className="block text-xs font-semibold uppercase p-2">Check-out</label>
                    <input type="date" id="checkout" value={checkOut} onChange={e => setCheckOut(e.target.value)} className="w-full p-2 border-none rounded-tr-lg focus:ring-0"/>
                </div>
                <div className="col-span-2 relative" ref={guestSelectorRef}>
                    <button onClick={handleToggleGuestSelector} className="w-full p-2 text-left border-t border-gray-400 flex justify-between items-center rounded-b-lg">
                        <div>
                            <label className="block text-xs font-semibold uppercase">Guests</label>
                            <span>{totalGuests} guest{totalGuests !== 1 ? 's' : ''}</span>
                        </div>
                        {isGuestSelectorOpen ? <ChevronUpIcon className="h-5 w-5" /> : <ChevronDownIcon className="h-5 w-5" />}
                    </button>
                    {isGuestSelectorOpen && <GuestSelector guests={guests} onGuestsChange={setGuests} maxGuests={property.guests} />}
                </div>
            </div>

            <button 
              onClick={handleReserve}
              className="w-full bg-pink-600 text-white font-bold py-3 px-4 rounded-lg mt-4 hover:bg-pink-700 transition-colors disabled:bg-gray-400"
              aria-label="Reserve your stay"
              disabled={!checkIn || !checkOut || numberOfNights <= 0}
            >
                Reserve
            </button>
            <p className="text-center text-sm text-gray-500 mt-2">You won't be charged yet</p>

            {numberOfNights > 0 && (
              <div className="mt-6 space-y-2 text-gray-700">
                  <div className="flex justify-between">
                      <span>${property.pricePerNight} x {numberOfNights} nights</span>
                      <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                      <span>Cleaning fee</span>
                      <span>${property.cleaningFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                      <span>Airbnb service fee</span>
                      <span>${property.serviceFee.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-300 pt-4 mt-4">
                    <div className="flex justify-between font-bold text-gray-900">
                        <span>Total before taxes</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
              </div>
            )}
        </div>
    </div>
  );
};


const PropertyDetails: FC<{ property: PropertyData }> = ({ property }) => (
  <div>
    <h1 className="text-3xl font-semibold text-gray-900">{property.title}</h1>
    <div className="flex items-center space-x-2 text-gray-700 mt-2">
      <StarIcon className="h-4 w-4 text-pink-600" />
      <span>{property.rating}</span>
      <span className="text-gray-500">·</span>
      <a href="#reviews" className="underline font-semibold">{property.reviewCount} reviews</a>
      <span className="text-gray-500">·</span>
      <span className="underline font-semibold">{property.location}</span>
    </div>

    <div className="my-8 py-8 border-t border-b border-gray-200">
      <div className="flex items-center">
        <div className="flex-grow">
          <h2 className="text-xl font-semibold">Entire home hosted by {property.hostName}</h2>
          <p className="text-gray-500">{property.guests} guests · {property.bedrooms} bedroom · {property.beds} bed · {property.baths} bath</p>
        </div>
        <img src="https://randomuser.me/api/portraits/women/9.jpg" alt={`Host ${property.hostName}`} className="w-14 h-14 rounded-full" />
      </div>
    </div>

    <div className="my-8 space-y-6">
      {property.highlights.map((highlight, index) => (
        <div key={index} className="flex items-center space-x-4">
          <div className="text-gray-800 w-6 h-6">{highlight.icon}</div>
          <div>
            <h3 className="font-semibold text-gray-900">{highlight.title}</h3>
            <p className="text-gray-500 text-sm">{highlight.subtitle}</p>
          </div>
        </div>
      ))}
    </div>

    <div className="my-8 py-8 border-t border-gray-200">
      <p className="text-gray-800 leading-relaxed">{property.description}</p>
    </div>

    <div className="my-8 py-8 border-t border-gray-200">
      <h2 className="text-xl font-semibold mb-4">What this place offers</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {property.amenities.map(amenity => <div key={amenity} className="flex items-center space-x-3"><CheckIcon /> <span>{amenity}</span></div>)}
      </div>
    </div>
  </div>
);

const CheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>;

const ReviewsSection: FC<{ reviews: Review[]; rating: number; reviewCount: number; }> = ({ reviews, rating, reviewCount }) => (
  <div id="reviews" className="my-12 py-8 border-t border-gray-200">
    <h2 className="text-2xl font-semibold flex items-center mb-6">
      <StarIcon className="h-5 w-5 text-pink-600 mr-2" />
      {rating} · {reviewCount} reviews
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
      {reviews.map(review => (
        <div key={review.id}>
          <div className="flex items-center space-x-3 mb-2">
            <img src={review.avatar} alt={review.author} className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-semibold">{review.author}</p>
              <p className="text-sm text-gray-500">{review.date}</p>
            </div>
          </div>
          <p className="text-gray-800 line-clamp-3">{review.text}</p>
        </div>
      ))}
    </div>
    <button className="mt-8 border border-gray-900 rounded-lg px-6 py-3 font-semibold hover:bg-gray-100 transition-colors">
      Show all {reviewCount} reviews
    </button>
  </div>
);

const Footer: FC = () => (
  <footer className="border-t border-gray-200 bg-gray-50 mt-16">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-sm text-gray-600">
      <div className="flex flex-wrap justify-between">
        <p>© 2023 Airbnb Clone, Inc.</p>
        <div className="flex space-x-4">
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Sitemap</a>
          <a href="#" className="hover:underline">Privacy</a>
        </div>
      </div>
    </div>
  </footer>
);

const App: FC = () => {
  const [propertyData, setPropertyData] = useState<PropertyData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // In a real app, you would fetch this data from an API
    // For this example, we'll use mock data with a short delay
    const timer = setTimeout(() => {
      try {
        setPropertyData(mockPropertyData);
      } catch (e) {
        setError('Failed to load property data.');
      }
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (error) {
    return <div className="flex items-center justify-center h-screen text-red-500">Error: {error}</div>;
  }

  if (!propertyData) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  return (
    <div className="bg-white font-sans">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold text-gray-900">{propertyData.title}</h1>
          <div className="flex items-center space-x-4">
              <a href="#" className="flex items-center space-x-2 underline"><ShareIcon className="h-5 w-5" /> <span>Share</span></a>
              <a href="#" className="flex items-center space-x-2 underline"><HeartIcon className="h-5 w-5" /> <span>Save</span></a>
          </div>
        </div>
        <PhotoGallery images={propertyData.images} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
          <div className="lg:col-span-2">
            <PropertyDetails property={propertyData} />
          </div>
          <div className="lg:col-span-1">
            <BookingPanel property={propertyData} />
          </div>
        </div>
        
        <ReviewsSection reviews={propertyData.reviews} rating={propertyData.rating} reviewCount={propertyData.reviewCount} />

      </main>
      <Footer />
    </div>
  );
};

export default App;
