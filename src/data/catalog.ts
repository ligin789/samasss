// Shared data model: leg -> service categories -> items.
// Home tiles, the category list screens, Trending and the cart all read from here.
// Only items named in the booking reference data are listed; fields the data does not give are left out.
import { ImageSourcePropType } from 'react-native';
import {
  BasicServiceProduct,
  CarProduct,
  CatalogItem,
  ExperienceProduct,
  LegService,
  LoungeProduct,
  MealProduct,
  ServiceCategory,
  ServiceCategoryId,
} from '../types';
import { findAirport } from './itinerary';

// ---------- Lounges @ SYD ----------

export const silverKrisLounge: LoungeProduct = {
  id: 'LGN987SYD',
  code: 'LGN987SYD',
  kind: 'lounge',
  // Source: EBC_Data_V0.2.ods, SYD-SIN_Travel_Retail-Lounges (supplier: SilverKris).
  title: 'SilverKris Lounge',
  operator: 'Singapore Airlines',
  access: 'Membership',
  price: 0,
  priceLabel: 'Included with membership',
  airportCode: 'SYD',
  airportLabel: 'Sydney (SYD)',
  terminal: 'Terminal 1',
  location: 'Terminal 1, Level 3',
  hours: ['06:00-19:00', '05:00-18:00'],
  facilities: [
    'Selection of warm food and light snacks',
    'Barista and bartender service',
    'Wireless internet',
    'Restrooms',
    'Wheelchair accessible restrooms',
    'Shower',
    'TV',
  ],
  // Full-width photos only. lounge_hero.jpg is 738px wide and is upscaled on 3x phones;
  // see the image report in the change summary.
  images: [
    // EBC data set photo: SYD-SIN Singapore Airlines' SilverKris Lounge.jpg
    require('../assets/images/lounge_silverkris.jpg'),
    require('../assets/images/lounge_hero.jpg'),
    require('../assets/images/lounge_hero_2.jpg'),
    require('../assets/images/lounge_hero_3.jpg'),
    require('../assets/images/lounge_hero_4.jpg'),
    require('../assets/images/lounge_hero_5.jpg'),
  ],
  gallery: [
    require('../assets/images/lounge_gallery_1.jpg'),
    require('../assets/images/lounge_gallery_2.jpg'),
    require('../assets/images/lounge_gallery_3.jpg'),
  ],
  thumbnail: require('../assets/images/lounge_silverkris.jpg'),
  logo: require('../assets/images/sq_logo_full.jpg'),
};

export const centurionLounge: LoungeProduct = {
  id: 'LGN988SYD',
  code: 'LGN988SYD',
  kind: 'lounge',
  title: 'The Centurion Lounge',
  operator: 'Centurion',
  access: 'Membership',
  price: 0,
  priceLabel: 'Included with membership',
  airportCode: 'SYD',
  airportLabel: 'Sydney (SYD)',
  terminal: 'Terminal 1',
  location: 'Terminal 1, near Gate 50-63',
  hours: ['06:00-22:00'],
  facilities: [
    'Dedicated work space',
    'High speed Wi-Fi',
    'Locally-inspired cuisine',
    'Premium bar',
    'Magazines & newspaper',
    // Listed in the sheet's Centurion facilities graphic, not in its text.
    'Large flat-screen TVs',
    'Private shower suites',
  ],
  note: 'For more details, please visit the American Express website.',
  // EBC data set photo: SYD-SIN The Centurion Lounge.jpg
  images: [require('../assets/images/lounge_centurion.jpg')],
  thumbnail: require('../assets/images/lounge_centurion.jpg'),
  gallery: [],
};

export const theHouseLounge: LoungeProduct = {
  id: 'LGN989SYD',
  code: 'LGN989SYD',
  kind: 'lounge',
  title: 'The House',
  operator: 'Aspire',
  access: 'Pay-to-use',
  price: 36.8,
  priceLabel: '$36.80 / person',
  airportCode: 'SYD',
  airportLabel: 'Sydney (SYD)',
  terminal: 'Terminal 1',
  location: 'Terminal 1, adjacent to Gate 50',
  hours: ['05:00-22:00'],
  facilities: [
    'Self-service hot and cold dishes',
    'Fully tended bar',
    'Barista coffee, speciality teas and freshly made smoothies & juices',
    'Waiter service',
    'Unlimited WiFi, charging points, plus newspapers and magazines',
    'Shower facilities',
  ],
  // EBC data set photo of The House bar interior (confirmed).
  images: [require('../assets/images/lounge_the_house.jpg')],
  thumbnail: require('../assets/images/lounge_the_house.jpg'),
  gallery: [],
};

// ---------- Kids Play Zone @ SYD ----------
// The data set says Play Zone details are "Available in JSON not in excel"; that JSON was not supplied.
// Details from sydneyairport.com.au ("Travelling with children" and the McDonald's T1 listing),
// fetched 2026-12-01, because the data-set JSON was not supplied. The data-set photo shows this playground.
export const kidsPlayZone: BasicServiceProduct = {
  id: 'play-zone-syd',
  kind: 'playZone',
  title: 'Kids Play Zone',
  price: null,
  priceLabel: 'Near Gate 50 · Level 2',
  airportCode: 'SYD',
  description:
    "A McDonald's play area with a physical playground, ideal for families looking for a spot to stop before flying. The McDonald's here also offers the full menu, healthier options and a McCafé.",
  location: 'T1 International, after security near Gate 50 · Level 2',
  details: [
    { label: 'Operated by', value: "McDonald's T1 International" },
    { label: 'Where', value: 'After security, near Gate 50, Level 2' },
    { label: 'Contact', value: '+61 2 9700 8461' },
    { label: 'Payment', value: 'AUD ($)' },
  ],
  nearby: [
    {
      title: 'Gate 10',
      text: "Interactive kids' zone with touch screen technology and multiple game options.",
    },
    {
      title: 'Gate 53',
      text: 'A digital activation in partnership with the Museum of Applied Arts and Science.',
    },
  ],
  sourceNote: 'Source: Sydney Airport (sydneyairport.com.au)',
  // EBC data set photo.
  images: [require('../assets/images/play_zone.jpg')],
  thumbnail: require('../assets/images/play_zone.jpg'),
};

// ---------- Meals (SIN-LHR) ----------

export const gardenPasta: MealProduct = {
  id: 'MEAL101SQ',
  code: 'MEAL101SQ',
  kind: 'meal',
  title: 'Little Garden Pasta',
  provider: 'Air-O-Meals',
  price: 12,
  priceLabel: '$12',
  description:
    'A child-friendly pasta with creamy tomato and vegetable sauce, served with sweet corn and tender peas. Nut-free, vegetarian, and mildly seasoned to provide a wholesome and comforting meal for young travellers.',
  images: [
    // EBC data set photo: Nut Free Meal.png
    require('../assets/images/pasta_nut_free.jpg'),
    require('../assets/images/pasta_hero.jpg'),
    require('../assets/images/pasta_hero_2.jpg'),
    require('../assets/images/pasta_hero_3.jpg'),
    require('../assets/images/pasta_hero_4.jpg'),
    require('../assets/images/pasta_hero_5.jpg'),
  ],
  thumbnail: require('../assets/images/pasta_nut_free.jpg'),
  tags: [
    { icon: 'nutFree', label: 'Nut-free', tone: 'warm' },
    { icon: 'leaf', label: 'Vegetarian', tone: 'green' },
    { icon: 'kid', label: 'Child-friendly', tone: 'purple' },
  ],
  ingredients: 'Pasta, tomato sauce, carrots, peas, corn, olive oil, herbs.',
  allergens: 'Wheat (Gluten), Milk (if cheese included).',
  // PAX004 Rohan is booked on the nut-free child meal.
  suggestedFor: ['PAX004'],
  // DATA ISSUE: the sheet (SIN-LHR_Nut-Free_Meal) says XA232 for SIN-LHR; the Flights sheet says XA322.
  sourceFlightNumber: 'XA232',
};

export const spinachDal: MealProduct = {
  id: 'M_PRI_DES_3_C3',
  code: 'M_PRI_DES_3_C3',
  kind: 'meal',
  title: 'Aubergine and Spinach Dal',
  provider: 'Air-O-Meals',
  serviceLabel: 'Economy Class · Lunch · Main Course',
  description:
    'A farm-to-table meal curated for our guests. We love turmeric for its vibrant colour, and earthy and mustard like aroma. Blended with spices inspired by north indian cuisine and softened with creamy coconut milk, it is a cornerstone ingredient in dal. Served with roasted aubergine and coriander rice.',
  price: 12.97,
  priceLabel: '$12.97 USD',
  altPriceLabel: 'GBP 9.57',
  crewCode: 'Orange - Mixed Options',
  // Unsplash photo (dal with greens and rice; no aubergine visible). See CREDITS.md.
  images: [require('../assets/images/dal_spinach.jpg')],
  thumbnail: require('../assets/images/dal_spinach.jpg'),
  tags: [{ icon: 'leaf', label: 'Vegetarian', tone: 'green' }],
  ingredients:
    'Aubergine, North indian style spice mix, brown basmati rice, garlic, onion, lentils, coconut milk, baby spinach.',
  allergens: 'Mustard, Celery.',
  // PAX002 Priya is booked on the vegetarian meal.
  suggestedFor: ['PAX002'],
};

// ---------- @ LHR ----------

export const evCar: CarProduct = {
  id: 'tesla-model-y-lhr',
  kind: 'car',
  title: 'Tesla Model Y',
  airportCode: 'LHR',
  // The data set says EV details are "Available in JSON not in excel"; that JSON was not supplied.
  price: null,
  priceLabel: 'Price to be confirmed',
  // Generic EV photos; none of them is a Tesla Model Y. See the asset report.
  images: [
    require('../assets/images/car_hero.jpg'),
    require('../assets/images/car_hero_2.jpg'),
    require('../assets/images/car_hero_3.jpg'),
    require('../assets/images/car_hero_4.jpg'),
    require('../assets/images/car_hero_5.jpg'),
  ],
  thumbnail: require('../assets/images/cart_car.jpg'),
  highlights: [],
  vehicleDetails: [],
  benefits: [],
};

// Hotel details are also "Available in JSON not in excel" in the data set.
export const hiltonKensington: BasicServiceProduct = {
  id: 'hilton-london-kensington',
  kind: 'hotel',
  title: 'Hilton London Kensington',
  price: null,
  priceLabel: 'Details to be confirmed',
  airportCode: 'LHR',
  // EBC data set photo; its file name says "Marriott Hotel", not Hilton.
  images: [require('../assets/images/hotel_room.jpg')],
  thumbnail: require('../assets/images/hotel_room.jpg'),
};

// Source: EBC_Data_V0.2.ods, SIN-LHR_Highland_Castle.
export const highlandCastle: ExperienceProduct = {
  id: 'highland-castle-lhr',
  kind: 'experience',
  title: 'Scottish Highland Castle Tour',
  category: 'Experiences · Sightseeing Tours',
  supplier: 'Highland Heritage Tours',
  description:
    'Guided day tour including castle entry, transport, and local heritage experience.',
  price: 95,
  currency: 'GBP',
  priceLabel: 'GBP 95 per person',
  airportCode: 'LHR',
  // EBC data set photo: SIN-LHR Scottish Highland Castle Tour.jpg
  images: [require('../assets/images/castle_tour.jpg')],
  thumbnail: require('../assets/images/castle_tour.jpg'),
  // Arjun's Travel Retail Purchases (Passenger_Info sheet) include the Highland Castle Experience.
  suggestedFor: ['PAX001'],
};

// ---------- Indexes ----------

export const catalogItems: CatalogItem[] = [
  silverKrisLounge,
  centurionLounge,
  theHouseLounge,
  kidsPlayZone,
  gardenPasta,
  spinachDal,
  evCar,
  hiltonKensington,
  highlandCastle,
];

export const itemsById: Record<string, CatalogItem> = Object.fromEntries(
  catalogItems.map(item => [item.id, item]),
);

function byKind<K extends CatalogItem['kind']>(kind: K) {
  return Object.fromEntries(
    catalogItems
      .filter(item => item.kind === kind)
      .map(item => [item.id, item]),
  ) as Record<string, Extract<CatalogItem, { kind: K }>>;
}

export const loungesById = byKind('lounge');
export const mealsById = byKind('meal');
export const carsById = byKind('car');

export const productThumbnails: Record<string, ImageSourcePropType> =
  Object.fromEntries(
    catalogItems
      .filter(item => item.thumbnail)
      .map(item => [item.id, item.thumbnail as ImageSourcePropType]),
  );

// ---------- Categories and the leg mapping ----------
// All category tiles use line icons (FeatureIcon keys) so they share one style.

export const serviceCategories: Record<ServiceCategoryId, ServiceCategory> = {
  lounge: {
    id: 'lounge',
    label: 'LOUNGES',
    icon: 'lounge',
  },
  playZone: {
    id: 'playZone',
    label: 'PLAY ZONE',
    icon: 'kid',
  },
  meal: {
    id: 'meal',
    label: 'MEALS',
    icon: 'dining',
  },
  carRental: {
    id: 'carRental',
    label: 'EV CAR\nRENTAL',
    icon: 'evCar',
  },
  hotel: {
    id: 'hotel',
    label: 'HOTEL',
    icon: 'hotel',
  },
  experience: {
    id: 'experience',
    label: 'HIGHLAND\nCASTLE TOUR',
    icon: 'castle',
  },
};

/** "Services by leg": which categories and items each leg offers. */
export const servicesByLeg: Record<string, LegService[]> = {
  'leg-1': [
    {
      categoryId: 'lounge',
      airportCode: 'SYD',
      itemIds: [silverKrisLounge.id, centurionLounge.id, theHouseLounge.id],
    },
    { categoryId: 'playZone', airportCode: 'SYD', itemIds: [kidsPlayZone.id] },
  ],
  'leg-2': [
    // Nut-free and vegetarian meals are grouped under one Meals category.
    { categoryId: 'meal', itemIds: [gardenPasta.id, spinachDal.id] },
    { categoryId: 'carRental', airportCode: 'LHR', itemIds: [evCar.id] },
    {
      categoryId: 'hotel',
      airportCode: 'LHR',
      itemIds: [hiltonKensington.id],
    },
    {
      categoryId: 'experience',
      airportCode: 'LHR',
      itemIds: [highlandCastle.id],
    },
  ],
};

export function legServices(legId: string): LegService[] {
  return servicesByLeg[legId] ?? [];
}

export function findLegService(
  legId: string,
  categoryId: ServiceCategoryId,
): LegService | undefined {
  return legServices(legId).find(service => service.categoryId === categoryId);
}

export function itemsForLegService(service: LegService): CatalogItem[] {
  return service.itemIds.map(id => itemsById[id]).filter(Boolean);
}

/** Trending for a leg: every item that leg offers, in category order. */
export function trendingForLeg(legId: string): CatalogItem[] {
  return legServices(legId).flatMap(itemsForLegService);
}

/** The leg an item is offered on. */
export function legIdForItem(itemId: string): string | undefined {
  return Object.keys(servicesByLeg).find(legId =>
    servicesByLeg[legId].some(service => service.itemIds.includes(itemId)),
  );
}

export function serviceLocationLabel(service: LegService): string {
  if (!service.airportCode) {
    return 'Inflight';
  }
  return findAirport(service.airportCode)?.label ?? service.airportCode;
}
