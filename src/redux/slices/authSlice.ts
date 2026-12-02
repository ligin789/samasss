import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  pnr: string;
  lastName: string;
  isSignedIn: boolean;
}

const initialState: AuthState = {
  pnr: '',
  lastName: '',
  isSignedIn: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    bookingRetrieved(
      state,
      action: PayloadAction<{ pnr: string; lastName: string }>,
    ) {
      state.pnr = action.payload.pnr;
      state.lastName = action.payload.lastName;
      state.isSignedIn = true;
    },
    signedOut() {
      return initialState;
    },
  },
});

export const { bookingRetrieved, signedOut } = authSlice.actions;
export default authSlice.reducer;
