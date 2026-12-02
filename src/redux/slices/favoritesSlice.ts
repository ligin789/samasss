import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FavoritesState {
  productIds: string[];
}

const initialState: FavoritesState = {
  productIds: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    favoriteToggled(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.productIds = state.productIds.includes(id)
        ? state.productIds.filter(existingId => existingId !== id)
        : [...state.productIds, id];
    },
  },
});

export const { favoriteToggled } = favoritesSlice.actions;
export default favoritesSlice.reducer;
