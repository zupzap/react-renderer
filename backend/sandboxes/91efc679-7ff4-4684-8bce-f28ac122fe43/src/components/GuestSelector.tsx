import React from 'react';
import type { Guests } from '../types';

interface GuestSelectorProps {
  guests: Guests;
  setGuests: React.Dispatch<React.SetStateAction<Guests>>;
  maxGuests: number;
  onClose: () => void;
}

const GuestCounter: React.FC<{ label: string; description?: string; count: number; onDecrement: () => void; onIncrement: () => void; decrementDisabled: boolean; incrementDisabled: boolean; }> = ({ label, description, count, onDecrement, onIncrement, decrementDisabled, incrementDisabled }) => (
  <div className="flex justify-between items-center">
    <div>
      <p className="font-semibold">{label}</p>
      {description && <p className="text-sm text-gray-500">{description}</p>}
    </div>
    <div className="flex items-center space-x-4">
      <button onClick={onDecrement} disabled={decrementDisabled} className="h-8 w-8 border border-gray-300 rounded-full flex items-center justify-center text-gray-500 hover:border-gray-700 disabled:opacity-50 disabled:cursor-not-allowed" aria-label={`Decrease ${label.toLowerCase()}`}>
        -
      </button>
      <span className="w-4 text-center">{count}</span>
      <button onClick={onIncrement} disabled={incrementDisabled} className="h-8 w-8 border border-gray-300 rounded-full flex items-center justify-center text-gray-500 hover:border-gray-700 disabled:opacity-50 disabled:cursor-not-allowed" aria-label={`Increase ${label.toLowerCase()}`}>
        +
      </button>
    </div>
  </div>
);

export const GuestSelector: React.FC<GuestSelectorProps> = ({ guests, setGuests, maxGuests, onClose }) => {
  const totalGuests = guests.adults + guests.children;
  const canAddGuest = totalGuests < maxGuests;
  const canAddInfant = guests.infants < 5;

  const handleUpdateGuest = (type: keyof Guests, delta: number) => {
    setGuests(prev => {
      const newValue = prev[type] + delta;
      if (type === 'adults' && newValue < 1) return prev; 
      if (newValue < 0) return prev;
      return { ...prev, [type]: newValue };
    });
  };

  return (
    <div className="absolute top-full right-0 mt-2 w-80 bg-white border border-gray-200 rounded-xl shadow-lg p-6 space-y-5 z-10">
      <GuestCounter 
        label="Adults"
        description="Age 13+"
        count={guests.adults}
        onDecrement={() => handleUpdateGuest('adults', -1)}
        onIncrement={() => handleUpdateGuest('adults', 1)}
        decrementDisabled={guests.adults <= 1}
        incrementDisabled={!canAddGuest}
      />
      <GuestCounter 
        label="Children"
        description="Ages 2-12"
        count={guests.children}
        onDecrement={() => handleUpdateGuest('children', -1)}
        onIncrement={() => handleUpdateGuest('children', 1)}
        decrementDisabled={guests.children <= 0}
        incrementDisabled={!canAddGuest}
      />
      <GuestCounter 
        label="Infants"
        description="Under 2"
        count={guests.infants}
        onDecrement={() => handleUpdateGuest('infants', -1)}
        onIncrement={() => handleUpdateGuest('infants', 1)}
        decrementDisabled={guests.infants <= 0}
        incrementDisabled={!canAddInfant}
      />
      <div className="text-sm text-gray-600 pt-2 border-t border-gray-200">
        This place has a maximum of {maxGuests} guests, not including infants. 
      </div>
       <div className="flex justify-end">
          <button onClick={onClose} className="font-bold underline text-sm">Close</button>
       </div>
    </div>
  );
};
