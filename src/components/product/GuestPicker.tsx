import { useState } from 'react';
import { guestLabel } from './GuestButton';

export const guestOptions = [1, 2, 3, 4, 5].map(count => ({
  label: guestLabel(count),
  value: count,
}));

/** Local state for a guest count chosen from the shared option sheet. */
export function useGuestPicker(initialGuests: number | null) {
  const [guests, setGuests] = useState<number | null>(initialGuests);
  const [isOpen, setIsOpen] = useState(false);
  return {
    guests,
    setGuests,
    isOpen,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  };
}
