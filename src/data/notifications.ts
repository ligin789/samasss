// Notifications follow the passenger's active leg; there is no station selection.
// Content comes from the Flights sheet (ETD/ETA after disruption, gate changes).
import type { RootState } from '../redux/store';
import { FlightLeg } from '../types';
import { findAirport, findLeg, flightLegs } from './itinerary';
import { delayAlert } from './mockData';

export interface TripNotification {
  id: string;
  kind: 'delay' | 'gate' | 'ev';
  title: string;
  message: string;
}

/** Flight status updates for a leg: delay and arrival gate change. */
export function flightUpdates(leg: FlightLeg): TripNotification[] {
  const updates: TripNotification[] = [];
  const to = findAirport(leg.to)?.label ?? leg.to;

  if (leg.estimatedDeparture || leg.estimatedArrival) {
    const parts = [
      leg.estimatedDeparture &&
        `now departs at ${leg.estimatedDeparture} (scheduled ${leg.departureTime})`,
      leg.estimatedArrival &&
        `arrives ${to} at ${leg.estimatedArrival} (scheduled ${leg.arrivalTime})`,
    ].filter(Boolean);
    updates.push({
      id: `${leg.id}-delay`,
      kind: 'delay',
      title: `${leg.flightNumber} is delayed`,
      message:
        `${leg.flightNumber} ${parts.join(' and ')}` +
        (leg.delayReason ? ` because ${leg.delayReason}.` : '.'),
    });
  }

  if (leg.gateHistory && leg.gateHistory.length > 1) {
    const current = leg.gateHistory[leg.gateHistory.length - 1];
    const previous = leg.gateHistory.slice(0, -1).join(', then ');
    updates.push({
      id: `${leg.id}-gate`,
      kind: 'gate',
      title: `Arrival gate changed to ${current}`,
      message: `Your arrival gate${
        leg.arrivalTerminal ? ` in ${leg.arrivalTerminal}` : ''
      } is now ${current} (previously ${previous}).`,
    });
  }
  return updates;
}

/** Everything the bell shows for a leg: flight updates plus the EV pickup alert. */
export function notificationsForLeg(
  legId: string,
  evAlertDismissed: boolean,
): TripNotification[] {
  const leg = findLeg(legId) ?? flightLegs[0];
  const items = flightUpdates(leg);
  if (delayAlert.legId === leg.id && !evAlertDismissed) {
    items.unshift({
      id: 'ev-pickup',
      kind: 'ev',
      title: delayAlert.title,
      message: delayAlert.message,
    });
  }
  return items;
}

/** Bell badge: unseen notifications on the active leg. Opening the Notifications screen clears it. */
export const selectNotificationCount = (state: RootState) =>
  state.trip.seenNotificationLegIds.includes(state.trip.selectedLegId)
    ? 0
    : notificationsForLeg(
        state.trip.selectedLegId,
        state.trip.delayAlertDismissed,
      ).length;

/** Whether the EV pickup alert card applies to the active leg. */
export const selectShowDelayAlert = (state: RootState) =>
  !state.trip.delayAlertDismissed &&
  state.trip.selectedLegId === delayAlert.legId;
