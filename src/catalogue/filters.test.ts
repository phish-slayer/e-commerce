import { describe, expect, it } from 'vitest';
import { findProducts } from './filters';
import { products } from './products';

const names = (...args: Parameters<typeof findProducts> extends [unknown, ...infer Rest] ? Rest : never) =>
  findProducts(products, ...args).map((product) => product.name);

describe('findProducts', () => {
  it('keeps shelf order, light to dark', () => {
    const levels = findProducts(products, 'All', '').map((product) => product.roastLevel);
    expect(levels).toEqual([...levels].sort());
  });

  it('matches every word, in any field', () => {
    expect(names('All', 'ethiopia peach')).toEqual(['Ethiopian Yirgacheffe']);
    expect(names('All', ' CEDAR ')).toEqual(['Sumatra Mandheling']);
    expect(names('All', 'tea')).toEqual([]);
  });

  it('combines a filter with a search', () => {
    expect(names('Dark', 'chocolate')).toEqual(['Artisan Espresso Blend', 'Sumatra Mandheling']);
    expect(names('Decaf', '')).toEqual(['Swiss Water Decaf']);
  });
});
