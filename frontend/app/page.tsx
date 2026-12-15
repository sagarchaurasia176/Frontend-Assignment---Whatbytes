import Sidebar from './components/filters/Sidebar';
import ProductGrid from './components/product/ProductGrid';
import { fetchProducts } from './lib/api';

export default async function Page() {
  // Fetch products on the server
  const allProducts = await fetchProducts();
  
  // Remove last 2 products (show only 18 instead of 20)
  const products = allProducts.slice(0, -2);

  return (
    <div className="container mx-auto px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Product Listing</h2>
          
          {/* Product Grid */}
          <ProductGrid products={products} />
        </div>
      </div>
    </div>
  );
}