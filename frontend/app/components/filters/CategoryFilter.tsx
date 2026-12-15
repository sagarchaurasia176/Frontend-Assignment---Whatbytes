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
    <div className="mb-6">
      <h3 className="text-white font-semibold text-lg mb-4">Category</h3>
      <div className="space-y-3">
        {categories.map((category) => (
          <label
            key={category.value}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <input
              type="radio"
              name="category"
              value={category.value}
              checked={selectedCategory === category.value}
              onChange={() => onCategoryChange(category.value)}
              className="w-4 h-4 text-white border-white/30 focus:ring-2 focus:ring-white/50 cursor-pointer"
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
