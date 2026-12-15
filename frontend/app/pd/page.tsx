import { fetchProducts } from '../lib/api';

// Force dynamic rendering - don't cache this page
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function TestPage() {
  let products = [] as any;
  let error = null;
  
  try {
    products = await fetchProducts();
    console.log('Test page - Products loaded:', products.length);
  } catch (err) {
    error = err instanceof Error ? err.message : 'Unknown error';
    console.error('Test page - Error:', err);
  }

  return (
    <div className="container mx-auto px-8 py-16">
      <h1 className="text-4xl font-bold mb-8">API Test Page</h1>
      
      {error ? (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <p className="font-bold">Error:</p>
          <p>{error}</p>
        </div>
      ) : (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          <p className="font-bold">✅ Success!</p>
          <p>Loaded {products.length} products</p>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-4">Products Data:</h2>
        <pre className="bg-gray-100 p-4 rounded overflow-auto max-h-96">
          {JSON.stringify(products, null, 2)}
        </pre>
      </div>

      <div className="mt-8">
        <a href="/" className="text-blue-600 hover:underline">← Back to Home</a>
      </div>
    </div>
  );
}
