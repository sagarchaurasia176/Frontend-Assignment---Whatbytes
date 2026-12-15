'use client';

import React, { useState, useEffect } from 'react';
import { CategoryType } from '@/app/types/product';
import CategoryFilter from './CategoryFilter';
import PriceSlider from './PriceSlider';

interface SidebarProps {
  initialCategory?: CategoryType;
  initialPriceRange?: [number, number];
  onFilterChange?: (filters: {
    category: CategoryType;
    priceRange: [number, number];
  }) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  initialCategory = 'all',
  initialPriceRange = [0, 1000],
  onFilterChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>(initialCategory);
  const [priceRange, setPriceRange] = useState<[number, number]>(initialPriceRange);

  // Sync with URL changes
  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setPriceRange(initialPriceRange);
  }, [initialPriceRange]);

  const handleCategoryChange = (category: CategoryType) => {
    setSelectedCategory(category);
    if (onFilterChange) {
      onFilterChange({ category, priceRange });
    }
  };

  const handlePriceChange = (range: [number, number]) => {
    setPriceRange(range);
    if (onFilterChange) {
      onFilterChange({ category: selectedCategory, priceRange: range });
    }
  };

  return (
    <aside className="w-full lg:w-[280px] bg-[#0d5cb6] rounded-xl p-6 shadow-lg h-fit sticky top-8">
      {/* Title */}
      <h2 className="text-white text-2xl font-bold mb-6 pb-4 border-b border-white/20">
        Filters
      </h2>

      {/* Category Filter */}
      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
      />

      {/* Divider */}
      <div className="border-t border-white/20 my-6" />

      {/* Price Slider */}
      <PriceSlider priceRange={priceRange} onPriceChange={handlePriceChange} />
    </aside>
  );
};

export default Sidebar;
