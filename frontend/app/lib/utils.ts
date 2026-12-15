import { type ClassValue, clsx } from 'clsx';
import { Product, CategoryType } from '@/app/types/product';

/**
 * Utility for conditional class names
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Normalize API category to our app categories
 * FakeStore API returns: electronics, jewelery, men's clothing, women's clothing
 */
export function normalizeCategory(apiCategory: string): CategoryType {
  const lower = apiCategory.toLowerCase();
  
  if (lower.includes('electronic')) return 'electronics';
  if (lower.includes('clothing') || lower.includes('jewelery')) return 'clothing';
  
  return 'electronics'; // Default fallback
}

/**
 * Format price to USD currency
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

/**
 * Filter products based on criteria
 */
export function filterProducts(
  products: Product[],
  filters: {
    category: CategoryType;
    priceRange: [number, number];
    search: string;
  }
): Product[] {
  return products.filter((product) => {
    // Category filter
    if (filters.category !== 'all') {
      const productCategory = normalizeCategory(product.category);
      if (productCategory !== filters.category) return false;
    }

    // Price range filter
    if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
      return false;
    }

    // Search filter (case-insensitive, matches title or description)
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesTitle = product.title.toLowerCase().includes(searchLower);
      const matchesDescription = product.description.toLowerCase().includes(searchLower);
      if (!matchesTitle && !matchesDescription) return false;
    }

    return true;
  });
}
