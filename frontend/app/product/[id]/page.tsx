import { notFound } from 'next/navigation';
import { fetchProductById } from '@/app/lib/api';
import ProductDetailClient from '@/app/components/product/ProductDetailClient';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const productId = parseInt(id, 10);

  // Validate ID
  if (isNaN(productId)) {
    notFound();
  }

  // Fetch product from API
  const product = await fetchProductById(productId);

  // If product not found, show 404
  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
