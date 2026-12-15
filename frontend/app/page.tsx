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
      <div className="container mx-auto px-8 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0d5cb6] mx-auto mb-4"></div>
            <p className="text-gray-600">Loading products...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-8 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p className="font-bold">Error:</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-8 py-8">
      <ProductListingClient products={products} />
    </div>
  );
}