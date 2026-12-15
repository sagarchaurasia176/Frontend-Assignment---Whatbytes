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
      <div className="container mx-auto px-8 py-16">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0d5cb6] mx-auto mb-4"></div>
            <p className="text-gray-600">Loading product...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-8 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="flex justify-center mb-6">
            <PackageX className="w-24 h-24 text-gray-400" />
          </div>
          
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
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
