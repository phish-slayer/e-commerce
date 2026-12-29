import { describe, expect, it } from 'vitest';
import { products } from '../catalogue/products';
import { cartReducer, MAX_QUANTITY, parseCart, priceCart } from './cart';

describe('cart', () => {
  it('adds to a line that is already there', () => {
    const once = cartReducer([], { type: 'add', id: 1, quantity: 1 });
    expect(cartReducer(once, { type: 'add', id: 1, quantity: 2 })).toEqual([{ id: 1, quantity: 3 }]);
  });

  it('removes a line at zero and stops at the limit', () => {
    const cart = [{ id: 1, quantity: 2 }];
    expect(cartReducer(cart, { type: 'set', id: 1, quantity: 0 })).toEqual([]);
    expect(cartReducer(cart, { type: 'add', id: 1, quantity: 500 })[0].quantity).toBe(MAX_QUANTITY);
  });

  it('prices lines from the catalogue without rounding errors', () => {
    const { count, total } = priceCart([{ id: 1, quantity: 3 }, { id: 2, quantity: 1 }], products);
    expect(count).toBe(4);
    expect(total).toBe(3 * 1850 + 1600);
  });

  it('reads saved carts and drops anything damaged', () => {
    const saved = JSON.stringify([{ id: 1, quantity: 2 }, { id: 99, quantity: 1 }, { id: 2, quantity: -1 }, null]);
    expect(parseCart(saved, products)).toEqual([{ id: 1, quantity: 2 }]);
    expect(parseCart('{oops', products)).toEqual([]);
    expect(parseCart(null, products)).toEqual([]);
  });
});
