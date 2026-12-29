import type { Product } from '../catalogue/products';

// The cart holds ids and quantities only, so prices always come from the catalogue
export interface CartLine {
  id: number;
  quantity: number;
}

export type Cart = CartLine[];

export type CartAction =
  | { type: 'add'; id: number; quantity: number }
  | { type: 'set'; id: number; quantity: number }
  | { type: 'clear' };

export const MAX_QUANTITY = 20;
const limit = (quantity: number) => Math.min(quantity, MAX_QUANTITY);

export function cartReducer(cart: Cart, action: CartAction): Cart {
  switch (action.type) {
    case 'add': {
      const line = cart.find(({ id }) => id === action.id);
      if (!line) return [...cart, { id: action.id, quantity: limit(action.quantity) }];
      return cartReducer(cart, { ...action, type: 'set', quantity: line.quantity + action.quantity });
    }
    case 'set':
      if (action.quantity <= 0) return cart.filter(({ id }) => id !== action.id);
      return cart.map((line) =>
        line.id === action.id ? { ...line, quantity: limit(action.quantity) } : line,
      );
    case 'clear':
      return [];
  }
}

// Reads a saved cart. Damaged lines and products that are no longer sold are left out.
export function parseCart(saved: string | null, products: Product[]): Cart {
  try {
    const lines: unknown = JSON.parse(saved ?? '[]');
    if (!Array.isArray(lines)) return [];
    return lines.flatMap((line) => {
      const { id, quantity } = (line ?? {}) as Partial<CartLine>;
      const isValid =
        products.some((product) => product.id === id) && Number.isInteger(quantity) && quantity! > 0;
      return isValid ? [{ id: id!, quantity: limit(quantity!) }] : [];
    });
  } catch {
    return [];
  }
}

export function priceCart(cart: Cart, products: Product[]) {
  const lines = cart.flatMap(({ id, quantity }) => {
    const product = products.find((candidate) => candidate.id === id);
    return product ? [{ product, quantity, total: product.price * quantity }] : [];
  });
  return {
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    total: lines.reduce((sum, line) => sum + line.total, 0),
  };
}
