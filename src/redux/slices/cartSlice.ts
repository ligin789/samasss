import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem } from '../../types';
import type { RootState } from '../store';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

type NewCartItem = Omit<CartItem, 'id' | 'quantity'> & { quantity?: number };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    itemAdded(state, action: PayloadAction<NewCartItem>) {
      const { quantity = 1, ...newItem } = action.payload;
      // Named-passenger orders and rentals are kept as separate lines; per-guest items merge.
      const canMerge = !newItem.passengerNames && !newItem.note;
      const existing = canMerge
        ? state.items.find(
            item =>
              item.productId === newItem.productId &&
              item.legId === newItem.legId &&
              item.priceLabel === newItem.priceLabel &&
              !item.passengerNames &&
              !item.note,
          )
        : undefined;
      if (existing) {
        existing.quantity += quantity;
        return;
      }
      state.items.push({
        ...newItem,
        id: `${newItem.productId}-${Date.now()}-${state.items.length}`,
        quantity,
      });
    },
    quantityIncreased(state, action: PayloadAction<string>) {
      const item = state.items.find(i => i.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },
    quantityDecreased(state, action: PayloadAction<string>) {
      const item = state.items.find(i => i.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },
    itemRemoved(state, action: PayloadAction<string>) {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    cartCleared(state) {
      state.items = [];
    },
  },
});

export const {
  itemAdded,
  quantityIncreased,
  quantityDecreased,
  itemRemoved,
  cartCleared,
} = cartSlice.actions;

export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartCount = (state: RootState) => state.cart.items.length;
export const selectCartTotal = (state: RootState) =>
  state.cart.items.reduce(
    (sum, item) => sum + item.unitTotal * item.quantity,
    0,
  );

export default cartSlice.reducer;
