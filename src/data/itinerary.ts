// Booking MH4K2L: passengers and the two flight legs.
import { Airport, Booking, FlightLeg } from '../types';

export const airports: Airport[] = [
  {
    code: 'SYD',
    name: 'Sydney Airport',
    city: 'Sydney',
    label: 'Sydney (SYD)',
  },
  {
    code: 'SIN',
    name: 'Changi Airport',
    city: 'Singapore',
    label: 'Singapore Changi (SIN)',
  },
  {
    code: 'LHR',
    name: 'Heathrow Airport',
    city: 'London',
    label: 'London Heathrow (LHR)',
  },
];

export function findAirport(code: string): Airport | undefined {
  return airports.find(airport => airport.code === code);
}

export const flightLegs: FlightLeg[] = [
  {
    id: 'leg-1',
    flightNumber: 'XA232',
    from: 'SYD',
    to: 'SIN',
    departureTime: '11:00',
    arrivalTime: '17:30',
    date: '06 JUN',
    aircraft: 'VX-SKA (787-9)',
    // Flights sheet: gate "A6 -> B10 -> A3"; ETD/ETA comments after defect detection.
    arrivalGate: 'A3',
    gateHistory: ['A6', 'B10', 'A3'],
    arrivalTerminal: 'T3',
    status: 'Delayed',
    estimatedDeparture: '11:35',
    estimatedArrival: '18:30',
    delayReason: 'a defect was found during pre-departure checks',
  },
  {
    // DATA ISSUE: the nut-free meal record lists this leg as XA232.
    // The itinerary says XA322, which is used here (see MealProduct.sourceFlightNumber).
    id: 'leg-2',
    flightNumber: 'XA322',
    from: 'SIN',
    to: 'LHR',
    departureTime: '19:00',
    arrivalTime: '04:55(+1)',
    date: '06 JUN',
    aircraft: 'VX-SKF (787)',
    // Flights sheet: status DLYD; "New ETD after HNH 19:10", ETA 05:05.
    status: 'Delayed',
    estimatedDeparture: '19:10',
    estimatedArrival: '05:05(+1)',
    delayReason: 'it is holding for connecting passengers',
  },
];

export function findLeg(legId: string): FlightLeg | undefined {
  return flightLegs.find(leg => leg.id === legId);
}

export const booking: Booking = {
  pnr: 'MH4K2L',
  lastName: 'Mehta',
  hotel: 'Hilton London Kensington',
  carRental: 'Tesla Model Y',
  passengers: [
    {
      id: 'PAX001',
      firstName: 'Arjun',
      lastName: 'Mehta',
      age: 38,
      gender: 'Male',
      type: 'Adult',
      loyalty: 'KrisFlyer Gold',
      seats: { 'leg-1': '59A', 'leg-2': '45D' },
      meal: 'Standard Meal',
      loungeAccess: 'Yes',
    },
    {
      id: 'PAX002',
      firstName: 'Priya',
      lastName: 'Mehta',
      age: 36,
      gender: 'Female',
      type: 'Adult',
      seats: { 'leg-1': '60C', 'leg-2': '45E' },
      meal: 'Vegetarian',
      loungeAccess: 'Yes',
    },
    {
      id: 'PAX003',
      firstName: 'Anya',
      lastName: 'Mehta',
      age: 9,
      gender: 'Female',
      type: 'Child',
      seats: { 'leg-1': '59K', 'leg-2': '45F' },
      meal: 'Kids Meal',
      loungeAccess: 'Accompanying Adult',
    },
    {
      id: 'PAX004',
      firstName: 'Rohan',
      lastName: 'Mehta',
      age: 6,
      gender: 'Male',
      type: 'Child',
      seats: { 'leg-1': '60H', 'leg-2': '45G' },
      meal: 'Nut-free child meal',
      allergyAlert: 'Visible to check-in, crew and catering',
      loungeAccess: 'Accompanying Adult',
    },
  ],
};

const bookings: Booking[] = [booking];

/** The booking matching a PNR and last name (case-insensitive), if any. */
export function findBooking(
  pnr: string,
  lastName: string,
): Booking | undefined {
  const normalizedPnr = pnr.trim().toUpperCase();
  const normalizedName = lastName.trim().toLowerCase();
  return bookings.find(
    b => b.pnr === normalizedPnr && b.lastName.toLowerCase() === normalizedName,
  );
}

/** First name of the lead passenger on the matching booking, or null if none matches. */
export function leadPassengerFirstName(
  pnr: string,
  lastName: string,
): string | null {
  return findBooking(pnr, lastName)?.passengers[0]?.firstName ?? null;
}
