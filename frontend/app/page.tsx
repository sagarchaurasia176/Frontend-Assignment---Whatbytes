import ProductListingClient from './components/ProductListingClient';
import { fetchProducts } from './lib/api';

export default async function Page() {
  // Fetch products on the server
  const allProducts = await fetchProducts();
  
  // Remove last 2 products (show only 18 instead of 20)
  const products = allProducts.slice(0, -2);

  return (
    <div className="container mx-auto px-8 py-8">
      <ProductListingClient products={products} />
    </div>
  );
}