'use client';

import React, { useMemo } from 'react';
import toast from 'react-hot-toast';
import { Product } from '@/app/types/product';
import Sidebar from './filters/Sidebar';
import ProductGrid from './product/ProductGrid';
import { useProductFilters } from '@/app/hooks/useProductFilters';
import { filterProducts } from '@/app/lib/utils';
import { useAppDispatch } from '@/app/store/hooks';
import { addItem } from '@/app/store/cartSlice';

interface ProductListingClientProps {
  products: Product[];
}

const ProductListingClient: React.FC<ProductListingClientProps> = ({
  products,
}) => {
  const { filters, updateFilters } = useProductFilters();
  const dispatch = useAppDispatch();

  // Filter products based on current filter state
  const filteredProducts = useMemo(() => {
    return filterProducts(products, filters);
  }, [products, filters]);

  // Handle filter changes from Sidebar
  const handleFilterChange = (newFilters: {
    category: string;
    priceRange: [number, number];
  }) => {
    updateFilters({
      category: newFilters.category as any,
      priceRange: newFilters.priceRange,
    });
  };

  // Handle add to cart
  const handleAddToCart = (product: Product) => {
    dispatch(addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    }));
    
    // Show success toast
    toast.success(`Added "${product.title}" to cart`, {
      style: {
        background: '#0d5cb6',
        color: '#fff',
      },
    });
  };

  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:gap-8">
      {/* Sidebar - sync with URL state */}
      <Sidebar
        initialCategory={filters.category}
        initialPriceRange={filters.priceRange}
        onFilterChange={handleFilterChange}
      />

      {/* Main Content Area */}
      <div className="min-w-0 flex-1">
        <div className="mb-4 sm:mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Product Listing</h2>
          <p className="text-gray-600 text-sm mt-2">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        {/* Product Grid */}
        <ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} />
      </div>
    </div>
  );
};

export default ProductListingClient;
