const MONTHS = [
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUN',
  'JUL',
  'AUG',
  'SEP',
  'OCT',
  'NOV',
  'DEC',
];
const EXTRA_HOURS = [10, 15, 18];
const DAYS_AHEAD = 7;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function formatBookingDate(timestamp: number) {
  const date = new Date(timestamp);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${hours}:${minutes}, ${day} ${
    MONTHS[date.getMonth()]
  } ${date.getFullYear()}`;
}

/**
 * Pickup / return slots for a week starting on the default pickup's day:
 * the default pickup time itself plus a few fixed hours each day.
 */
export function buildDateOptions(defaultPickup: number) {
  const anchor = new Date(defaultPickup);
  const values = new Set<number>([defaultPickup]);
  for (let dayOffset = 0; dayOffset < DAYS_AHEAD; dayOffset++) {
    const day = anchor.getDate() + dayOffset;
    // Same time of day as the default pickup, then fixed hours.
    values.add(
      new Date(
        anchor.getFullYear(),
        anchor.getMonth(),
        day,
        anchor.getHours(),
        anchor.getMinutes(),
      ).getTime(),
    );
    for (const hour of EXTRA_HOURS) {
      values.add(
        new Date(anchor.getFullYear(), anchor.getMonth(), day, hour).getTime(),
      );
    }
  }
  return [...values]
    .filter(value => value >= defaultPickup)
    .sort((a, b) => a - b)
    .map(value => ({ label: formatBookingDate(value), value }));
}

/** Default return: one day after pickup. */
export function defaultReturnTime(pickup: number) {
  const date = new Date(pickup);
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + 1,
    date.getHours(),
    date.getMinutes(),
  ).getTime();
}

export function rentalDays(pickup: number, dropOff: number) {
  return Math.max(1, Math.ceil((dropOff - pickup) / MS_PER_DAY));
}
