"use client"

import { createContext, useContext, useState, ReactNode } from 'react';

interface BookingContextType {
  pickup: string;
  dropoff: string;
  setPickup: (pickup: string) => void;
  setDropoff: (dropoff: string) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [pickup, setPickupState] = useState('');
  const [dropoff, setDropoffState] = useState('');

  return (
    <BookingContext.Provider value={{
      pickup,
      dropoff,
      setPickup: setPickupState,
      setDropoff: setDropoffState,
    }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}

