// Local demo content (artwork, banners, feed). Booking, itinerary and service data live in
// itinerary.ts and catalog.ts. Replace with API responses once a backend is available.
import { ServiceCategoryId } from '../types';
import { evCar, gardenPasta } from './catalog';

export { airports, flightLegs } from './itinerary';
export {
  carsById,
  evCar,
  gardenPasta,
  loungesById,
  mealsById,
  productThumbnails,
  silverKrisLounge,
} from './catalog';

export const images = {
  loginSky: require('../assets/images/login_sky.jpg'),
  logoMark: require('../assets/images/logo_mark.png'),
  logoWordmark: require('../assets/images/logo_wordmark.png'),
  loginSkyline: require('../assets/images/login_skyline.jpg'),
  terminalHeader: require('../assets/images/terminal_header.png'),
  changiLogo: require('../assets/images/changi_logo.jpg'),
  familyLounge: require('../assets/images/family_lounge.jpg'),
  loungeBanner: require('../assets/images/lounge_banner.jpg'),
  foodFeed: require('../assets/images/food_feed.jpg'),
  sqLogoFull: require('../assets/images/sq_logo_full.jpg'),
  sqLogoMark: require('../assets/images/sq_logo_mark.jpg'),
};

/** EV pickup alert for the delayed SIN-LHR arrival (ETA 05:05 per the Flights sheet). */
export const delayAlert = {
  legId: 'leg-2',
  title: 'Arrival Delay – Check Your EV Pickup',
  message:
    'XA322 now lands at London Heathrow at 05:05 instead of 04:55. Check that your Tesla Model Y pickup time still works.',
};

export interface PromoBannerData {
  id: string;
  legId: string;
  badge?: string;
  title: string;
  description: string;
  ctaLabel: string;
  /** null hides the price tag. */
  priceFrom: number | null;
  image: number;
  categoryId: ServiceCategoryId;
  /** Opens this item's detail; without it the banner opens the category list. */
  productId?: string;
}

export const banners: PromoBannerData[] = [
  {
    id: 'syd-lounges',
    legId: 'leg-1',
    badge: '3 lounges',
    title: 'Lounges\nat Sydney',
    description: 'SilverKris, Centurion and The House, all in Terminal 1.',
    ctaLabel: 'View Lounges',
    priceFrom: null,
    image: images.familyLounge,
    categoryId: 'lounge',
  },
  {
    id: 'kids-meal',
    legId: 'leg-2',
    badge: 'Nut-free',
    title: 'Little Garden\nPasta Inflight',
    description: 'Nut-free, vegetarian and child-friendly.',
    ctaLabel: 'Order Meal',
    priceFrom: gardenPasta.price,
    image: images.foodFeed,
    categoryId: 'meal',
    productId: gardenPasta.id,
  },
  {
    id: 'ev-car',
    legId: 'leg-2',
    badge: 'EV rental',
    title: 'Tesla Model Y\nat Heathrow',
    description: 'Ready at London Heathrow (LHR) when you land.',
    ctaLabel: 'Book Ride',
    priceFrom: evCar.price,
    image: require('../assets/images/car_hero.jpg'),
    categoryId: 'carRental',
    productId: evCar.id,
  },
];

export function bannersForLeg(legId: string) {
  return banners.filter(banner => banner.legId === legId);
}

// ---------- Destination inspiration (EBC data set: Travel_Retail_-_Micro_texts + photos) ----------

/** Header micro text per leg. Only SYD-SIN has one in the data set. */
export const legHeadlines: Record<string, string> = {
  'leg-1': 'A Journey Worth a Thousand Stories',
};

/** "Holiday package text" from the micro-texts sheet. */
export const holidayPackagesText =
  'Explore Curated Holiday Packages for Your Destination';

export interface DestinationCard {
  id: string;
  legId: string;
  title: string;
  image: number;
}

export const destinationCards: DestinationCard[] = [
  // SYD-SIN: titles are the data-set file names (the sheet has no card texts for this leg).
  {
    id: 'memorable-stay',
    legId: 'leg-1',
    title: 'Memorable Stay with Loved Ones',
    image: require('../assets/images/dest_memorable_stay.jpg'),
  },
  {
    id: 'weekend-getaway',
    legId: 'leg-1',
    title: 'Your Weekend Getaway',
    image: require('../assets/images/dest_weekend_getaway.jpg'),
  },
  {
    id: 'summer-retreat',
    legId: 'leg-1',
    title: 'A Pleasant Summer Retreat',
    image: require('../assets/images/dest_summer_retreat.jpg'),
  },
  // SIN-LHR: Card 1-3 micro texts.
  {
    id: 'cherished-moments',
    legId: 'leg-2',
    title: 'Cherished Moments Together',
    image: require('../assets/images/dest_cherished_moments.jpg'),
  },
  {
    id: 'weekend-escapes',
    legId: 'leg-2',
    title: 'Quick Weekend Escapes',
    image: require('../assets/images/dest_weekend_escapes.jpg'),
  },
  {
    id: 'summer-stays',
    legId: 'leg-2',
    title: 'Refreshing Summer Stays',
    image: require('../assets/images/dest_summer_stays.jpg'),
  },
];

export function destinationCardsForLeg(legId: string) {
  return destinationCards.filter(card => card.legId === legId);
}
