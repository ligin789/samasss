import { ImageSourcePropType } from 'react-native';

export interface Airport {
  code: string;
  name: string;
  city: string;
  /** Label used in forms, e.g. "London Heathrow (LHR)". */
  label: string;
}

export interface FlightLeg {
  id: string;
  flightNumber: string;
  from: string;
  to: string;
  /** Scheduled departure, "HH:mm". */
  departureTime: string;
  /** Scheduled arrival, "HH:mm" with an optional day offset: "04:55(+1)". */
  arrivalTime: string;
  /** Departure date as shown on the booking, e.g. "06 JUN". */
  date: string;
  aircraft: string;
  arrivalGate?: string;
  arrivalTerminal?: string;
  status?: string;
  /** Latest estimates from operations, same format as the scheduled times. */
  estimatedDeparture?: string;
  estimatedArrival?: string;
  /** Why the estimate moved, e.g. "defect found before departure". */
  delayReason?: string;
  /** Arrival gates in the order they were assigned; the last is current. */
  gateHistory?: string[];
}

export interface Passenger {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  gender: 'Male' | 'Female';
  type: 'Adult' | 'Child';
  loyalty?: string;
  /** Seat on each leg, keyed by leg id. */
  seats: Record<string, string>;
  meal: string;
  /** Shown to check-in, crew and catering. */
  allergyAlert?: string;
  loungeAccess: 'Yes' | 'Accompanying Adult';
}

export interface Booking {
  pnr: string;
  lastName: string;
  passengers: Passenger[];
  hotel: string;
  carRental: string;
}

interface BaseProduct {
  id: string;
  title: string;
  /** null when the source data has no price. */
  price: number | null;
  /** Defaults to USD ($). */
  currency?: Currency;
  /** How the price is presented, e.g. "$36.80 / person". */
  priceLabel: string;
  rating?: number;
  reviewCount?: string;
  description?: string;
  /** Full-resolution hero photos. Empty when the data has none. */
  images: ImageSourcePropType[];
  thumbnail?: ImageSourcePropType;
}

export interface CarSpec {
  icon: string;
  value: string;
  label: string;
}

export interface CarProduct extends BaseProduct {
  kind: 'car';
  category?: string;
  airportCode: string;
  co2Emission?: string;
  highlights: CarSpec[];
  vehicleDetails: { icon: string; label: string }[];
  benefits: string[];
}

export interface MealProduct extends BaseProduct {
  kind: 'meal';
  code: string;
  provider: string;
  /** e.g. "Economy Class Lunch · Main Course". */
  serviceLabel?: string;
  /** Alternative currency price as given in the data, e.g. "GBP 9.57". */
  altPriceLabel?: string;
  crewCode?: string;
  tags: { icon: string; label: string; tone: 'green' | 'warm' | 'purple' }[];
  ingredients: string;
  allergens: string;
  /** Passengers whose booked meal preference is this meal; preselected when ordering. */
  suggestedFor?: string[];
  /** Flight number as written in the meal's own source record, when it differs from the itinerary. */
  sourceFlightNumber?: string;
}

export interface LoungeProduct extends BaseProduct {
  kind: 'lounge';
  code: string;
  operator: string;
  access: 'Membership' | 'Pay-to-use';
  airportCode: string;
  airportLabel: string;
  terminal: string;
  location: string;
  hours: string[];
  facilities: string[];
  note?: string;
  gallery: ImageSourcePropType[];
  logo?: ImageSourcePropType;
}

/** Items the reference data names but gives few or no details for. */
export interface BasicServiceProduct extends BaseProduct {
  kind: 'hotel' | 'playZone';
  airportCode: string;
  /** e.g. "T1 International, after security near Gate 50 · Level 2". */
  location?: string;
  /** Label/value facts shown as rows on the info screen. */
  details?: { label: string; value: string }[];
  /** Related spots worth knowing about (e.g. other play areas in the terminal). */
  nearby?: { title: string; text: string }[];
  /** Where the details came from, when not the booking data set. */
  sourceNote?: string;
}

export interface ExperienceProduct extends BaseProduct {
  kind: 'experience';
  category: string;
  supplier: string;
  airportCode: string;
  /** Passengers who bought this in the booking data; preselected. */
  suggestedFor?: string[];
}

export type Currency = 'USD' | 'GBP';

export type Product =
  | CarProduct
  | MealProduct
  | LoungeProduct
  | ExperienceProduct;
export type CatalogItem = Product | BasicServiceProduct;

export type ServiceCategoryId =
  | 'lounge'
  | 'playZone'
  | 'meal'
  | 'carRental'
  | 'hotel'
  | 'experience';

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  /** FeatureIcon key. All tiles share one colour scheme (see ServiceTile). */
  icon: string;
}

/** One category offered on one leg, with the items available for it. */
export interface LegService {
  categoryId: ServiceCategoryId;
  /** Airport where the service is used; undefined for inflight services. */
  airportCode?: string;
  itemIds: string[];
}

export interface CartItem {
  id: string;
  productId: string;
  legId: string;
  title: string;
  /** Price per unit, e.g. "$36.80 per guest". */
  priceLabel: string;
  /** Price of one unit (one guest, one passenger, or the whole rental). */
  unitTotal: number;
  /** Guests / passengers / rentals. The cart total is unitTotal × quantity. */
  quantity: number;
  currency?: Currency;
  /** Set for meals ordered for named passengers; quantity then follows this list. */
  passengerNames?: string[];
  /** Extra detail shown under the price, e.g. pickup time. */
  note?: string;
}
