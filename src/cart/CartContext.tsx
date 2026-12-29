import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { products } from '../catalogue/products';
import { cartReducer, parseCart, priceCart } from './cart';

const STORAGE_KEY = 'ember-brew-cart';

function readSavedCart() {
  try {
    return parseCart(localStorage.getItem(STORAGE_KEY), products);
  } catch {
    return []; // Storage is blocked
  }
}

function useCartState() {
  const [cart, dispatch] = useReducer(cartReducer, undefined, readSavedCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Storage is off or full: the cart still works for this visit
    }
  }, [cart]);

  return useMemo(
    () => ({
      ...priceCart(cart, products),
      add: (id: number, quantity = 1) => dispatch({ type: 'add', id, quantity }),
      setQuantity: (id: number, quantity: number) => dispatch({ type: 'set', id, quantity }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [cart],
  );
}

const CartContext = createContext<ReturnType<typeof useCartState> | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  return <CartContext.Provider value={useCartState()}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart must be used inside a CartProvider');
  return cart;
}
