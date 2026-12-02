// Date-aware helpers for itinerary times such as "04:55(+1)".
import { FlightLeg } from '../types';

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

export interface ScheduleTime {
  hours: number;
  minutes: number;
  dayOffset: number;
}

const TIME_PATTERN = /^(\d{1,2}):(\d{2})\s*(?:\(?\s*\+(\d+)\s*\)?)?$/;

/** Parses "HH:mm", "HH:mm(+1)" or "HH:mm +1". Throws on anything else. */
export function parseScheduleTime(value: string): ScheduleTime {
  const match = TIME_PATTERN.exec(value.trim());
  if (!match) {
    throw new Error(`Invalid schedule time: "${value}"`);
  }
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) {
    throw new Error(`Invalid schedule time: "${value}"`);
  }
  return { hours, minutes, dayOffset: match[3] ? Number(match[3]) : 0 };
}

/**
 * Resolves a booking date such as "06 JUN" to a local midnight Date.
 * The data has no year, so this picks the next occurrence on or after `now`.
 */
export function resolveLegDate(label: string, now = new Date()): Date {
  const [dayText, monthText] = label.trim().toUpperCase().split(/\s+/);
  const month = MONTHS.indexOf(monthText);
  const day = Number(dayText);
  if (month < 0 || !day) {
    throw new Error(`Invalid leg date: "${label}"`);
  }
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const candidate = new Date(now.getFullYear(), month, day);
  if (candidate < today) {
    candidate.setFullYear(candidate.getFullYear() + 1);
  }
  return candidate;
}

/** Scheduled arrival of a leg as a Date, with any "+1" day rollover applied. */
export function legArrival(leg: FlightLeg, now = new Date()): Date {
  const date = resolveLegDate(leg.date, now);
  const { hours, minutes, dayOffset } = parseScheduleTime(leg.arrivalTime);
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + dayOffset,
    hours,
    minutes,
  );
}

export function addMinutes(date: Date, minutes: number): Date {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    date.getHours(),
    date.getMinutes() + minutes,
  );
}

export const PICKUP_BUFFER_MINUTES = 15;

/** Default car pickup: the leg's scheduled arrival plus 15 minutes. */
export function defaultPickupTime(leg: FlightLeg, now = new Date()): Date {
  return addMinutes(legArrival(leg, now), PICKUP_BUFFER_MINUTES);
}
