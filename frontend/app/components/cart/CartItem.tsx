'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '@/app/types/cart';
import { formatPrice } from '@/app/lib/utils';
import QuantitySelector from '@/app/components/product/QuantitySelector';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

const CartItem: React.FC<CartItemProps> = ({ item, onUpdateQuantity, onRemove }) => {
  const itemTotal = item.price * item.quantity;

  return (
    <div className="flex gap-6 p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
      {/* Product Image */}
      <Link href={`/product/${item.id}`} className="flex-shrink-0">
        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center p-2">
          <Image
            src={item.image}
            alt={item.title}
            width={80}
            height={80}
            className="object-contain"
            unoptimized
          />
        </div>
      </Link>

      {/* Item Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <Link href={`/product/${item.id}`}>
            <h3 className="text-lg font-semibold text-gray-800 hover:text-[#0d5cb6] transition-colors line-clamp-2">
              {item.title}
            </h3>
          </Link>
          <p className="text-gray-600 mt-1">{formatPrice(item.price)} each</p>
        </div>

        {/* Quantity and Remove */}
        <div className="flex items-center gap-4 mt-4">
          <QuantitySelector
            quantity={item.quantity}
            onQuantityChange={(qty) => onUpdateQuantity(item.id, qty)}
          />
          <button
            onClick={() => onRemove(item.id)}
            className="text-red-500 hover:text-red-700 flex items-center gap-2 font-medium transition-colors"
            aria-label="Remove item"
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">Remove</span>
          </button>
        </div>
      </div>

      {/* Item Total */}
      <div className="flex-shrink-0 text-right">
        <p className="text-2xl font-bold text-[#0d5cb6]">
          {formatPrice(itemTotal)}
        </p>
      </div>
    </div>
  );
};

export default CartItem;
