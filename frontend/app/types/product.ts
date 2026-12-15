// Types matching FakeStore API response
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

// Our app's category enum for filtering
export type CategoryType = 'all' | 'electronics' | 'clothing' | 'home';

// Filter state type
export interface ProductFilters {
  category: CategoryType;
  priceRange: [number, number];
  search: string;
}
