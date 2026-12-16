'use client';

import React from 'react';
import { CategoryType } from '@/app/types/product';

interface CategoryFilterProps {
  selectedCategory: CategoryType;
  onCategoryChange: (category: CategoryType) => void;
}

const categories: { value: CategoryType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'clothing', label: 'Clothing' },
  { value: 'home', label: 'Home' },
];

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onCategoryChange,
}) => {
  return (
    <div className="lg:mb-6">
      <h3 className="text-white font-semibold mb-1 lg:text-lg lg:mb-4">Category</h3>
      <div className="grid grid-cols-2 gap-x-2 sm:grid-cols-4 lg:grid-cols-1 lg:gap-y-3">
        {categories.map((category) => (
          <label
            key={category.value}
            className="flex min-h-10 items-center gap-2 lg:min-h-0 lg:gap-3 cursor-pointer group"
          >
            <input
              type="radio"
              name="category"
              value={category.value}
              checked={selectedCategory === category.value}
              onChange={() => onCategoryChange(category.value)}
              className="w-4 h-4 shrink-0 text-white border-white/30 focus:ring-2 focus:ring-white/50 cursor-pointer"
            />
            <span className="text-white/90 group-hover:text-white transition-colors">
              {category.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
