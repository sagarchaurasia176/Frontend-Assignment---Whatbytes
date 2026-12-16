'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Product } from '@/app/types/product';
import { formatPrice } from '@/app/lib/utils';
import Rating from '@/app/components/ui/Rating';
import QuantitySelector from './QuantitySelector';
import { useAppDispatch } from '@/app/store/hooks';
import { addItem } from '@/app/store/cartSlice';

interface ProductDetailClientProps {
  product: Product;
}

const ProductDetailClient: React.FC<ProductDetailClientProps> = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleAddToCart = () => {
    // Add item to cart 'quantity' times
    for (let i = 0; i < quantity; i++) {
      dispatch(addItem({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      }));
    }
    
    // Show success toast
    toast.success(
      `Added ${quantity} ${quantity > 1 ? 'items' : 'item'} to cart`,
      {
        style: {
          background: 'white',
          color: '#fff',
        },
      }
    );
    
    // Reset quantity to 1
    setQuantity(1);
  };

  return (
    <div className="mx-auto max-w-[96rem] p-4 sm:p-6 lg:p-8">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-600 hover:text-[#0d5cb6] mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back to Products</span>
      </button>

      {/* Product Detail */}
      <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
          {/* Left: Image */}
          <div className="flex items-center justify-center bg-gray-50 rounded-lg p-4 sm:p-6 lg:p-8">
            <div className="relative w-full max-w-md aspect-square max-h-56 sm:max-h-[21rem] lg:max-h-none">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col wrap-anywhere">
            {/* Category Badge */}
            <div className="mb-4">
              <span className="inline-block bg-[#0d5cb6]/10 text-[#0d5cb6] px-4 py-2 rounded-full text-sm font-semibold">
                {product.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="mb-6">
              <Rating
                rating={product.rating.rate}
                count={product.rating.count}
                showCount
              />
            </div>

            {/* Price */}
            <div className="mb-5 sm:mb-8">
              <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d5cb6]">
                {formatPrice(product.price)}
              </span>
            </div>

            {/* Description */}
            <div className="mb-5 sm:mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Description
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="mb-5 sm:mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Quantity
              </h3>
              <QuantitySelector
                quantity={quantity}
                onQuantityChange={setQuantity}
              />
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-[#0d5cb6] hover:bg-[#0a4a94] text-white py-4 rounded-lg flex items-center justify-center gap-3 text-lg font-semibold transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              Add {quantity > 1 ? `${quantity} items` : 'to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailClient;
