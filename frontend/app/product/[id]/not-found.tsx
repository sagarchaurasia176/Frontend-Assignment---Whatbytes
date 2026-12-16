import Link from 'next/link';
import { PackageX } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[96rem] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="max-w-md mx-auto text-center">
        <div className="flex justify-center mb-6">
          <PackageX className="w-24 h-24 text-gray-400" />
        </div>
        
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
          Product Not Found
        </h1>
        
        <p className="text-gray-600 mb-8">
          Sorry, we couldn't find the product you're looking for. It may have been removed or the link is incorrect.
        </p>
        
        <Link
          href="/"
          className="inline-block bg-[#0d5cb6] hover:bg-[#0a4a94] text-white px-8 py-3 rounded-lg font-semibold transition-colors"
        >
          Back to Products
        </Link>
      </div>
    </div>
  );
}
