import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
import { store } from '../src/redux/store';
import { bookingRetrieved, signedOut } from '../src/redux/slices/authSlice';
import { legSelected } from '../src/redux/slices/tripSlice';

function allText(renderer: ReactTestRenderer.ReactTestRenderer) {
  const toText = (children: unknown): string | null => {
    if (typeof children === 'string') {
      return children;
    }
    if (
      Array.isArray(children) &&
      children.every(c => typeof c === 'string' || typeof c === 'number')
    ) {
      return children.join('');
    }
    return null;
  };
  return renderer.root
    .findAll(node => toText(node.props.children) !== null)
    .map(node => toText(node.props.children))
    .join('|');
}

let renderer: ReactTestRenderer.ReactTestRenderer;

afterEach(async () => {
  await ReactTestRenderer.act(() => {
    renderer.unmount();
    store.dispatch(signedOut());
    store.dispatch(legSelected('leg-1'));
  });
});

test('home greets the lead passenger and follows the selected leg', async () => {
  store.dispatch(bookingRetrieved({ pnr: 'MH4K2L', lastName: 'Mehta' }));
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<App />);
  });

  let text = allText(renderer);
  expect(text).toContain('Hello Arjun');
  expect(text).toContain('LOUNGES');
  expect(text).toContain('The Centurion Lounge');
  expect(text).not.toContain('TAXI');

  await ReactTestRenderer.act(() => {
    store.dispatch(legSelected('leg-2'));
  });
  text = allText(renderer);
  expect(text).toContain('Tesla Model Y');
  expect(text).toContain('Aubergine and Spinach Dal');
  expect(text).not.toContain('The Centurion Lounge');
});

test('greeting falls back to "Hello" when the booking does not match', async () => {
  store.dispatch(bookingRetrieved({ pnr: 'ZZ9ZZ9', lastName: 'Smith' }));
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<App />);
  });
  const text = allText(renderer);
  expect(text).not.toContain('Hello Arjun');
  expect(text).toContain('Hello');
});
