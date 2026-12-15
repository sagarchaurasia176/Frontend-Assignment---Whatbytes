import ProductListingClient from './components/ProductListingClient';
import { fetchProducts } from './lib/api';
import { Product } from './types/product';

// Force dynamic rendering
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Page() {
  let products: Product[] = [];
  
  try {
    // Fetch products on the server
    const allProducts = await fetchProducts();
    console.log(`Server: Fetched ${allProducts.length} products`);
    
    // Remove last 2 products (show only 18 instead of 20)
    products = allProducts.slice(0, -2);
  } catch (error) {
    console.error('Failed to fetch products on server:', error);
    // Products will be empty array, component will show "No products found"
  }

  return (
    <div className="container mx-auto px-8 py-8">
      <ProductListingClient products={products} />
    </div>
  );
}