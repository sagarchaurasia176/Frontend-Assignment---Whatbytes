import axios from 'axios';
import { Product } from '@/app/types/product';

const API_BASE = 'https://fakestoreapi.com';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch all products from FakeStore API
 */
export async function fetchProducts(): Promise<Product[]> {
  try {
    console.log('Fetching products from API...');
    const response = await apiClient.get<Product[]>('/products');
    console.log(`Fetched ${response.data.length} products`);
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    // Return empty array on error
    return [];
  }
}

/**
 * Fetch a single product by ID
 */
export async function fetchProductById(id: number): Promise<Product | null> {
  try {
    const response = await apiClient.get<Product>(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error);
    return null;
  }
}
