import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { flightLegs } from '../../data/mockData';
import type { RootState } from '../store';

interface TripState {
  selectedLegId: string;
  delayAlertDismissed: boolean;
  /** Legs whose notifications the passenger has opened (clears the bell badge). */
  seenNotificationLegIds: string[];
}

const initialState: TripState = {
  selectedLegId: flightLegs[0].id,
  delayAlertDismissed: false,
  seenNotificationLegIds: [],
};

const tripSlice = createSlice({
  name: 'trip',
  initialState,
  reducers: {
    legSelected(state, action: PayloadAction<string>) {
      state.selectedLegId = action.payload;
    },
    delayAlertDismissed(state) {
      state.delayAlertDismissed = true;
    },
    notificationsSeen(state, action: PayloadAction<string>) {
      if (!state.seenNotificationLegIds.includes(action.payload)) {
        state.seenNotificationLegIds.push(action.payload);
      }
    },
  },
});

export const { legSelected, delayAlertDismissed, notificationsSeen } =
  tripSlice.actions;

export const selectSelectedLeg = (state: RootState) =>
  flightLegs.find(leg => leg.id === state.trip.selectedLegId) ?? flightLegs[0];

export default tripSlice.reducer;
