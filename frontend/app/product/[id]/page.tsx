'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { notFound } from 'next/navigation';
import axios from 'axios';
import { Product } from '@/app/types/product';
import ProductDetailClient from '@/app/components/product/ProductDetailClient';

export default function ProductPage() {
  const params = useParams();
  const id = params.id as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      const productId = parseInt(id, 10);

      // Validate ID
      if (isNaN(productId)) {
        setError(true);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        // Fetch from client-side (user's browser)
        const response = await axios.get<Product>(`https://fakestoreapi.com/products/${productId}`);
        
        if (response.data) {
          setProduct(response.data);
        } else {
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
  }, [id]);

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
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
