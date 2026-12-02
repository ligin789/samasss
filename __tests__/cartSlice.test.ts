import cartReducer, {
  cartCleared,
  itemAdded,
  quantityDecreased,
  quantityIncreased,
} from '../src/redux/slices/cartSlice';

const pasta = {
  productId: 'little-garden-pasta',
  legId: 'leg-1',
  title: 'Little Garden Pasta',
  priceLabel: '$18 for 2',
  unitTotal: 36,
};

test('adding the same item twice increases its quantity', () => {
  let state = cartReducer(undefined, itemAdded(pasta));
  state = cartReducer(state, itemAdded(pasta));
  expect(state.items).toHaveLength(1);
  expect(state.items[0].quantity).toBe(2);
});

test('quantity never drops below one and the cart can be cleared', () => {
  let state = cartReducer(undefined, itemAdded(pasta));
  const id = state.items[0].id;
  state = cartReducer(state, quantityDecreased(id));
  expect(state.items[0].quantity).toBe(1);
  state = cartReducer(state, quantityIncreased(id));
  expect(state.items[0].quantity).toBe(2);
  state = cartReducer(state, cartCleared());
  expect(state.items).toHaveLength(0);
});

test('lounge for 4 guests is one line: 4 × $36.80 = $147.20', () => {
  const state = cartReducer(
    undefined,
    itemAdded({
      productId: 'LGN989SYD',
      legId: 'leg-1',
      title: 'The House',
      priceLabel: '$36.80 per guest',
      unitTotal: 36.8,
      quantity: 4,
    }),
  );
  expect(state.items).toHaveLength(1);
  expect(state.items[0].quantity).toBe(4);
  expect(state.items[0].unitTotal * state.items[0].quantity).toBeCloseTo(147.2);
});

test('meals for named passengers stay separate lines', () => {
  const meal = {
    productId: 'MEAL101SQ',
    legId: 'leg-2',
    title: 'Little Garden Pasta',
    priceLabel: '$12 per meal',
    unitTotal: 12,
  };
  let state = cartReducer(
    undefined,
    itemAdded({ ...meal, quantity: 1, passengerNames: ['Rohan Mehta'] }),
  );
  state = cartReducer(
    state,
    itemAdded({ ...meal, quantity: 1, passengerNames: ['Anya Mehta'] }),
  );
  expect(state.items).toHaveLength(2);
  expect(state.items.map(i => i.passengerNames)).toEqual([
    ['Rohan Mehta'],
    ['Anya Mehta'],
  ]);
});
