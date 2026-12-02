import {
  findLegService,
  itemsForLegService,
  legIdForItem,
  legServices,
  trendingForLeg,
} from '../src/data/catalog';
import {
  findAirport,
  findLeg,
  leadPassengerFirstName,
} from '../src/data/itinerary';
import { notificationsForLeg } from '../src/data/notifications';
import {
  defaultPickupTime,
  legArrival,
  parseScheduleTime,
} from '../src/data/schedule';
import { buildDateOptions } from '../src/screens/CarDetail/components/bookingDates';
import { formatPrice, formatTotals } from '../src/utils/format';

const leg1 = findLeg('leg-1')!;
const leg2 = findLeg('leg-2')!;
// Before the 06 JUN flights, so dates resolve to that same year.
const now = new Date(2027, 0, 15, 9, 0);

describe('schedule times', () => {
  test('parses plain and +1 day times', () => {
    expect(parseScheduleTime('17:30')).toEqual({
      hours: 17,
      minutes: 30,
      dayOffset: 0,
    });
    expect(parseScheduleTime('04:55(+1)')).toEqual({
      hours: 4,
      minutes: 55,
      dayOffset: 1,
    });
    expect(parseScheduleTime('04:55 +1')).toEqual({
      hours: 4,
      minutes: 55,
      dayOffset: 1,
    });
    expect(() => parseScheduleTime('4.55')).toThrow();
    expect(() => parseScheduleTime('25:00')).toThrow();
  });

  test('SIN-LHR pickup rolls over to the next day: 04:55(+1) + 15 min = 05:10', () => {
    const arrival = legArrival(leg2, now);
    expect([arrival.getMonth(), arrival.getDate()]).toEqual([5, 7]);
    const pickup = defaultPickupTime(leg2, now);
    expect([
      pickup.getFullYear(),
      pickup.getMonth(),
      pickup.getDate(),
      pickup.getHours(),
      pickup.getMinutes(),
    ]).toEqual([2027, 5, 7, 5, 10]);
  });

  test('same-day arrival: SYD-SIN 17:30 + 15 min = 17:45 on 06 JUN', () => {
    const pickup = defaultPickupTime(leg1, now);
    expect([pickup.getDate(), pickup.getHours(), pickup.getMinutes()]).toEqual([
      6, 17, 45,
    ]);
  });

  test('rolls over month and year ends', () => {
    const lateLeg = { ...leg2, date: '31 DEC', arrivalTime: '23:50' };
    const pickup = defaultPickupTime(lateLeg, new Date(2027, 11, 1));
    expect([
      pickup.getFullYear(),
      pickup.getMonth(),
      pickup.getDate(),
      pickup.getHours(),
      pickup.getMinutes(),
    ]).toEqual([2028, 0, 1, 0, 5]);
  });

  test('booking options start with the default pickup', () => {
    const pickup = defaultPickupTime(leg2, now).getTime();
    expect(buildDateOptions(pickup)[0].value).toBe(pickup);
  });
});

describe('booking lookup', () => {
  test('greets the lead passenger for the matching PNR and last name', () => {
    expect(leadPassengerFirstName('MH4K2L', 'Mehta')).toBe('Arjun');
    expect(leadPassengerFirstName('mh4k2l', ' mehta ')).toBe('Arjun');
  });

  test('returns null when nothing matches', () => {
    expect(leadPassengerFirstName('MH4K2L', 'Smith')).toBeNull();
    expect(leadPassengerFirstName('ABC123', 'Mehta')).toBeNull();
  });

  test('leg 2 is XA322 and the EV pickup airport label is London Heathrow (LHR)', () => {
    expect(leg2.flightNumber).toBe('XA322');
    expect(findAirport(leg2.to)?.label).toBe('London Heathrow (LHR)');
  });
});

describe('services by leg', () => {
  test('leg 1 offers lounges and play zone; leg 2 meals, EV, hotel, castle', () => {
    expect(legServices('leg-1').map(s => s.categoryId)).toEqual([
      'lounge',
      'playZone',
    ]);
    expect(legServices('leg-2').map(s => s.categoryId)).toEqual([
      'meal',
      'carRental',
      'hotel',
      'experience',
    ]);
  });

  test('all three SYD lounges are listed', () => {
    const lounges = itemsForLegService(findLegService('leg-1', 'lounge')!);
    expect(lounges.map(l => l.id)).toEqual([
      'LGN987SYD',
      'LGN988SYD',
      'LGN989SYD',
    ]);
  });

  test('trending is built only from the leg items', () => {
    expect(trendingForLeg('leg-1').map(i => i.title)).toEqual([
      'SilverKris Lounge',
      'The Centurion Lounge',
      'The House',
      'Kids Play Zone',
    ]);
    expect(trendingForLeg('leg-2').map(i => i.title)).toEqual([
      'Little Garden Pasta',
      'Aubergine and Spinach Dal',
      'Tesla Model Y',
      'Hilton London Kensington',
      'Scottish Highland Castle Tour',
    ]);
  });

  test('items know their leg', () => {
    expect(legIdForItem('tesla-model-y-lhr')).toBe('leg-2');
    expect(legIdForItem('LGN989SYD')).toBe('leg-1');
  });
});

describe('notifications follow the active leg', () => {
  test('leg 1 shows the XA232 delay and the A6 -> B10 -> A3 gate change', () => {
    const items = notificationsForLeg('leg-1', false);
    expect(items.map(n => n.kind)).toEqual(['delay', 'gate']);
    expect(items[0].message).toContain('11:35');
    expect(items[0].message).toContain('18:30');
    expect(items[1].title).toBe('Arrival gate changed to A3');
  });

  test('the EV pickup alert only appears on leg 2 until dismissed', () => {
    expect(notificationsForLeg('leg-1', false).some(n => n.kind === 'ev')).toBe(
      false,
    );
    expect(notificationsForLeg('leg-2', false).some(n => n.kind === 'ev')).toBe(
      true,
    );
    expect(notificationsForLeg('leg-2', true).some(n => n.kind === 'ev')).toBe(
      false,
    );
    expect(notificationsForLeg('leg-2', true)[0].message).toContain('05:05');
  });
});

test('formatPrice keeps cents only when needed', () => {
  expect(formatPrice(12)).toBe('$12');
  expect(formatPrice(36.8)).toBe('$36.80');
  expect(formatPrice(12.97 * 3)).toBe('$38.91');
  expect(formatPrice(95, 'GBP')).toBe('£95');
});

test('cart totals never add pounds to dollars', () => {
  const line = {
    id: 'x',
    legId: 'leg-2',
    title: 't',
    priceLabel: '',
    quantity: 2,
  };
  expect(
    formatTotals([
      { ...line, productId: 'MEAL101SQ', unitTotal: 12 },
      { ...line, productId: 'castle', unitTotal: 95, currency: 'GBP' },
    ]),
  ).toBe('$24 + £190');
});
