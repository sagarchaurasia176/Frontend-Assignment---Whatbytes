'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import { Product } from '@/app/types/product';
import ProductDetailClient from '@/app/components/product/ProductDetailClient';
import { PackageX } from 'lucide-react';
import Link from 'next/link';

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Reset state when ID changes
    setProduct(null);
    setLoading(true);
    setError(false);

    const fetchProduct = async () => {
      const productId = parseInt(id, 10);

      // Validate ID
      if (isNaN(productId) || productId < 1) {
        setError(true);
        setLoading(false);
        return;
      }

      try {
        console.log(`Fetching product ${productId}...`);
        
        // Fetch from client-side (user's browser)
        const response = await axios.get<Product>(
          `https://fakestoreapi.com/products/${productId}`,
          {
            timeout: 10000,
            headers: {
              'Cache-Control': 'no-cache',
            },
          }
        );
        
        if (response.data && response.data.id) {
          console.log('Product loaded:', response.data.title);
          setProduct(response.data);
          setError(false);
        } else {
          console.error('Invalid product data received');
          setError(true);
        }
      } catch (err) {
        console.error('Failed to fetch product:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]); // Re-fetch when ID changes

  if (loading) {
    return (
      <div className="mx-auto max-w-[96rem] p-4 sm:p-6 lg:p-8">
        {/* Back Button Skeleton */}
        <div className="h-6 w-40 bg-gray-200 rounded mb-6 animate-pulse" />

        {/* Product Detail Skeleton */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
            {/* Image Skeleton */}
            <div className="bg-gray-200 rounded-lg h-64 sm:h-96 lg:h-[500px] animate-pulse" />

            {/* Details Skeleton */}
            <div className="flex flex-col space-y-6">
              {/* Category Badge */}
              <div className="h-8 w-24 bg-gray-200 rounded-full animate-pulse" />
              
              {/* Title */}
              <div className="space-y-3">
                <div className="h-8 bg-gray-200 rounded animate-pulse" />
                <div className="h-8 bg-gray-200 rounded w-3/4 animate-pulse" />
              </div>
              
              {/* Rating */}
              <div className="h-6 bg-gray-200 rounded w-32 animate-pulse" />
              
              {/* Price */}
              <div className="h-16 bg-gray-200 rounded w-48 animate-pulse" />
              
              {/* Description */}
              <div className="space-y-2">
                <div className="h-6 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
              </div>
              
              {/* Quantity */}
              <div className="h-10 bg-gray-200 rounded w-40 animate-pulse" />
              
              {/* Add to Cart Button */}
              <div className="h-14 bg-gray-200 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-[96rem] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="flex justify-center mb-6">
            <PackageX className="w-24 h-24 text-gray-400" />
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            Product Not Found
          </h1>
          
          <p className="text-gray-600 mb-8">
            Sorry, we couldn't find the product you're looking for. It may have been removed or the link is incorrect.
          </p>
          
          <Link
            href="/"
            className="inline-block bg-[#0d5cb6] hover:bg-[#0a4a94] text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return <ProductDetailClient product={product} />;
}
