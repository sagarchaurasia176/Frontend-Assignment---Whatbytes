'use client';

import { useRef, useEffect } from 'react';
import { Provider } from 'react-redux';
import { makeStore, AppStore } from './store';
import { loadCart } from './cartSlice';

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const storeRef = useRef<AppStore | null>(null);
  
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  // Load cart from localStorage on mount (client-side only)
  useEffect(() => {
    const loadCartFromLocalStorage = () => {
      try {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
          const cartItems = JSON.parse(savedCart);
          storeRef.current?.dispatch(loadCart(cartItems));
        }
      } catch (error) {
        console.error('Failed to load cart from localStorage:', error);
      }
    };

    loadCartFromLocalStorage();
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (!storeRef.current) return;

    const unsubscribe = storeRef.current.subscribe(() => {
      try {
        const state = storeRef.current?.getState();
        if (state) {
          localStorage.setItem('cart', JSON.stringify(state.cart.items));
        }
      } catch (error) {
        console.error('Failed to save cart to localStorage:', error);
      }
    });

    return unsubscribe;
  }, []);

  return <Provider store={storeRef.current!}>{children}</Provider>;
}
