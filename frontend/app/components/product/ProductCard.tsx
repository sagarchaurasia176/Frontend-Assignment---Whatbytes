'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { Product } from '@/app/types/product';
import { formatPrice } from '@/app/lib/utils';
import Rating from '../ui/Rating';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking button
    e.stopPropagation(); // Stop event from bubbling to Link
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  return (
    <Link 
      href={`/product/${product.id}`} 
      prefetch={false}
      className="@container block min-w-0"
    >
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden h-full flex flex-col cursor-pointer">
        {/* Product Image */}
        <div className="relative w-full h-52 sm:h-64 bg-gray-100 flex items-center justify-center p-4 group">
          <Image
            src={product.image}
            alt={product.title}
            width={200}
            height={200}
            className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
            unoptimized // FakeStore API images are external
          />
        </div>

        {/* Card Content */}
        <div className="p-4 flex flex-col flex-1">
          {/* Title */}
          <h3 className="text-gray-800 font-semibold text-lg wrap-anywhere mb-2 line-clamp-2 min-h-[3.5rem]">
            {product.title}
          </h3>

          {/* Rating */}
          <div className="mb-3">
            <Rating
              rating={product.rating.rate}
              count={product.rating.count}
              showCount
            />
          </div>

          {/* Price & Button */}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
            <span className="text-2xl font-bold text-[#0d5cb6]">
              {formatPrice(product.price)}
            </span>
            <button
              onClick={handleAddToCart}
              className="bg-[#0d5cb6] hover:bg-[#0a4a94] text-white px-3 @min-[18rem]:px-4 py-2 min-h-11 rounded-lg flex items-center gap-2 transition-colors font-medium"
              aria-label={`Add ${product.title} to cart`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden @min-[17rem]:inline">Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
