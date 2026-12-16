'use client';

import { useEffect, useState } from 'react';
import ProductListingClient from './components/ProductListingClient';
import { Product } from './types/product';
import axios from 'axios';

export default function Page() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Fetch directly from client-side (user's browser)
        const response = await axios.get<Product[]>('https://fakestoreapi.com/products');
        const allProducts = response.data;
        
        console.log(`Client: Fetched ${allProducts.length} products`);
        
        // Remove last 2 products (show only 18 instead of 20)
        const filteredProducts = allProducts.slice(0, -2);
        setProducts(filteredProducts);
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-[96rem] p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:gap-8">
          {/* Sidebar Skeleton */}
          <div className="w-full shrink-0 lg:w-[280px] bg-[#0d5cb6] rounded-xl p-4 lg:p-6 h-72 sm:h-60 lg:h-[500px] animate-pulse">
            <div className="h-8 bg-white/20 rounded mb-3 lg:mb-6" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-1">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-6 bg-white/20 rounded" />
              ))}
            </div>
            <div className="h-px bg-white/20 my-4 lg:my-6" />
            <div className="h-6 bg-white/20 rounded mb-4" />
            <div className="h-2 bg-white/20 rounded" />
          </div>

          {/* Main Content Skeleton */}
          <div className="min-w-0 flex-1">
            <div className="mb-6">
              <div className="h-10 bg-gray-200 rounded w-1/3 mb-2 animate-pulse" />
              <div className="h-5 bg-gray-200 rounded w-1/4 animate-pulse" />
            </div>

            {/* Product Grid Skeleton */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="w-full h-52 sm:h-64 bg-gray-200 animate-pulse" />
                  <div className="p-4 space-y-3">
                    <div className="h-6 bg-gray-200 rounded animate-pulse" />
                    <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse" />
                    <div className="flex justify-between items-center">
                      <div className="h-8 bg-gray-200 rounded w-20 animate-pulse" />
                      <div className="h-10 bg-gray-200 rounded w-24 animate-pulse" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-[96rem] p-4 sm:p-6 lg:p-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p className="font-bold">Error:</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[96rem] p-4 sm:p-6 lg:p-8">
      <ProductListingClient products={products} />
    </div>
  );
}