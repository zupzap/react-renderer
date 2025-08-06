import React, { useState, useEffect, useMemo, useRef } from 'react';
import { StarIcon, ChevronDownIcon } from '../icons';
import type { Guests } from '../types';
import { GuestSelector } from './GuestSelector';

interface BookingWidgetProps {
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  maxGuests: number;
}

export const BookingWidget: React.FC<BookingWidgetProps> = ({ pricePerNight, rating, reviewCount, maxGuests }) => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState<Guests>({ adults: 1, children: 0, infants: 0 });
  const [isGuestSelectorOpen, setIsGuestSelectorOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const guestSelectorRef = useRef<HTMLDivElement>(null);

  const totalGuests = guests.adults + guests.children;
  const numberOfNights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    if (start >= end) return 0;
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }, [checkIn, checkOut]);

  const serviceFee = useMemo(() => Math.round(pricePerNight * numberOfNights * 0.14), [pricePerNight, numberOfNights]);
  const totalPrice = useMemo(() => (pricePerNight * numberOfNights) + serviceFee, [pricePerNight, numberOfNights, serviceFee]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (guestSelectorRef.current && !guestSelectorRef.current.contains(event.target as Node)) {
        setIsGuestSelectorOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleReserve = () => {
    if (!checkIn || !checkOut) {
      setError('Please select check-in and check-out dates.');
      return;
    }
    if (numberOfNights <= 0) {
      setError('Check-out date must be after check-in date.');
      return;
    }
    setError(null);
    alert(`Booking successful!\n\nDetails:\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nGuests: ${totalGuests} adults/children, ${guests.infants} infants\nTotal Price: $${totalPrice.toFixed(2)}`);
  };
  
  const handleDateChange = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setter(e.target.value);
    setError(null);
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 space-y-5">
      <div className="flex justify-between items-baseline">
        <div>
          <span className="text-2xl font-bold">${pricePerNight}</span>
          <span className="text-gray-600"> night</span>
        </div>
        <div className="flex items-center space-x-1">
          <StarIcon className="h-4 w-4 text-pink-500" />
          <span className="font-semibold">{rating.toFixed(1)}</span>
          <span className="text-gray-500 hover:underline cursor-pointer">({reviewCount} reviews)</span>
        </div>
      </div>

      <div className="border border-gray-300 rounded-lg">
        <div className="grid grid-cols-2">
          <div className="border-r border-gray-300 p-3">
            <label htmlFor="checkin" className="block text-xs font-semibold uppercase text-gray-700">Check-in</label>
            <input type="date" id="checkin" value={checkIn} onChange={handleDateChange(setCheckIn)} className="w-full text-sm bg-transparent outline-none" aria-label="Check-in date" />
          </div>
          <div className="p-3">
            <label htmlFor="checkout" className="block text-xs font-semibold uppercase text-gray-700">Check-out</label>
            <input type="date" id="checkout" value={checkOut} onChange={handleDateChange(setCheckOut)} className="w-full text-sm bg-transparent outline-none" aria-label="Check-out date" />
          </div>
        </div>
        <div className="border-t border-gray-300 p-3 relative" ref={guestSelectorRef}>
          <label htmlFor="guests-button" className="block text-xs font-semibold uppercase text-gray-700">Guests</label>
          <button id="guests-button" onClick={() => setIsGuestSelectorOpen(prev => !prev)} className="w-full flex justify-between items-center text-left" aria-haspopup="true" aria-expanded={isGuestSelectorOpen}>
            <span className="text-sm">{totalGuests} guest{totalGuests > 1 ? 's' : ''}{guests.infants > 0 ? `, ${guests.infants} infant` : ''}</span>
            <ChevronDownIcon className={`h-5 w-5 transition-transform ${isGuestSelectorOpen ? 'rotate-180' : ''}`} />
          </button>
          {isGuestSelectorOpen && (
            <GuestSelector guests={guests} setGuests={setGuests} maxGuests={maxGuests} onClose={() => setIsGuestSelectorOpen(false)} />
          )}
        </div>
      </div>

      <button onClick={handleReserve} className="w-full bg-pink-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-pink-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50">
        Reserve
      </button>
      
      {error && <p className="text-red-500 text-sm text-center">{error}</p>}

      {numberOfNights > 0 ? (
        <div className="space-y-2 text-gray-700">
          <p className="text-center text-sm">You won't be charged yet</p>
          <div className="flex justify-between">
            <span className="underline">${pricePerNight} x {numberOfNights} nights</span>
            <span>${(pricePerNight * numberOfNights).toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="underline">Airbnb service fee</span>
            <span>${serviceFee.toLocaleString()}</span>
          </div>
          <div className="border-t border-gray-200 pt-4 mt-4 flex justify-between font-bold text-black">
            <span>Total</span>
            <span>${totalPrice.toLocaleString()}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
};
