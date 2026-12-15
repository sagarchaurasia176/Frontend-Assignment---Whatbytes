import React from 'react';
import { formatPrice } from '@/app/lib/utils';

interface CartSummaryProps {
  subtotal: number;
  tax?: number;
  shipping?: number;
}

const CartSummary: React.FC<CartSummaryProps> = ({ 
  subtotal, 
  tax = 0, 
  shipping = 0 
}) => {
  const total = subtotal + tax + shipping;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-4 border-b">
        Order Summary
      </h2>

      <div className="space-y-4 mb-6">
        {/* Subtotal */}
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span className="font-semibold">{formatPrice(subtotal)}</span>
        </div>

        {/* Tax */}
        <div className="flex justify-between text-gray-600">
          <span>Tax (10%)</span>
          <span className="font-semibold">{formatPrice(subtotal * 0.1)}</span>
        </div>

        {/* Shipping */}
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span className="font-semibold text-green-600">Free</span>
        </div>
      </div>

      {/* Total */}
      <div className="flex justify-between items-center pt-4 border-t-2 mb-6">
        <span className="text-xl font-bold text-gray-800">Total</span>
        <span className="text-3xl font-bold text-[#0d5cb6]">
          {formatPrice(subtotal + subtotal * 0.1)}
        </span>
      </div>

      {/* Checkout Button */}
      <button className="w-full bg-[#0d5cb6] hover:bg-[#0a4a94] text-white py-4 rounded-lg font-semibold text-lg transition-colors">
        Proceed to Checkout
      </button>

      <p className="text-center text-gray-500 text-sm mt-4">
        Taxes calculated at checkout
      </p>
    </div>
  );
};

export default CartSummary;
