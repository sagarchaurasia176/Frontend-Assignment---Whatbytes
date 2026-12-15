'use client';

import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useCallback, useMemo } from 'react';
import { CategoryType } from '@/app/types/product';

export interface FilterState {
  category: CategoryType;
  priceRange: [number, number];
  search: string;
}

export function useProductFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // Parse current filters from URL
  const filters: FilterState = useMemo(() => {
    const category = (searchParams.get('category') as CategoryType) || 'all';
    const priceParam = searchParams.get('price') || '0-1000';
    const [min, max] = priceParam.split('-').map(Number);
    const search = searchParams.get('search') || '';

    return {
      category,
      priceRange: [min || 0, max || 1000] as [number, number],
      search,
    };
  }, [searchParams]);

  // Update URL with new filters
  const updateFilters = useCallback(
    (updates: Partial<FilterState>) => {
      const params = new URLSearchParams(searchParams.toString());

      // Update category
      if (updates.category !== undefined) {
        if (updates.category === 'all') {
          params.delete('category');
        } else {
          params.set('category', updates.category);
        }
      }

      // Update price range
      if (updates.priceRange !== undefined) {
        const [min, max] = updates.priceRange;
        if (min === 0 && max === 1000) {
          params.delete('price');
        } else {
          params.set('price', `${min}-${max}`);
        }
      }

      // Update search
      if (updates.search !== undefined) {
        if (updates.search === '') {
          params.delete('search');
        } else {
          params.set('search', updates.search);
        }
      }

      // Update URL without page reload
      const queryString = params.toString();
      router.push(`${pathname}${queryString ? `?${queryString}` : ''}`, {
        scroll: false,
      });
    },
    [searchParams, router, pathname]
  );

  return {
    filters,
    updateFilters,
  };
}
