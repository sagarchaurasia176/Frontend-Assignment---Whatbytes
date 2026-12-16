'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAppSelector, useAppDispatch } from '@/app/store/hooks';
import { selectCartItems, selectCartTotal, updateQuantity, removeItem } from '@/app/store/cartSlice';
import CartItem from '@/app/components/cart/CartItem';
import CartSummary from '@/app/components/cart/CartSummary';

export default function CartPage() {
  const cartItems = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartTotal);
  const dispatch = useAppDispatch();

  const handleUpdateQuantity = (id: number, quantity: number) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  const handleRemoveItem = (id: number) => {
    const item = cartItems.find(item => item.id === id);
    dispatch(removeItem(id));
    
    // Show toast notification
    if (item) {
      toast.success(`Removed "${item.title}" from cart`, {
        icon: '🗑️',
      });
    }
  };

  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-[96rem] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="flex justify-center mb-6">
            <ShoppingBag className="w-24 h-24 text-gray-300" />
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            Your Cart is Empty
          </h1>
          
          <p className="text-gray-600 mb-8">
            Looks like you haven't added anything to your cart yet. Start shopping to fill it up!
          </p>
          
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#0d5cb6] hover:bg-[#0a4a94] text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  // Cart with items
  return (
    <div className="mx-auto max-w-[96rem] p-4 sm:p-6 lg:p-8">
      {/* Back Button */}
      <Link
        href="/"
        className="flex items-center gap-2 text-gray-600 hover:text-[#0d5cb6] mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Continue Shopping</span>
      </Link>

      {/* Page Title */}
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Shopping Cart</h1>
      <p className="text-gray-600 mb-8">
        {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
      </p>

      {/* Cart Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onUpdateQuantity={handleUpdateQuantity}
              onRemove={handleRemoveItem}
            />
          ))}
        </div>

        {/* Cart Summary */}
        <div className="lg:col-span-1">
          <CartSummary subtotal={subtotal} />
        </div>
      </div>
    </div>
  );
}
