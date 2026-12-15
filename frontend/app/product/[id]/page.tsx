import { notFound } from 'next/navigation';
import { fetchProductById } from '@/app/lib/api';
import ProductDetailClient from '@/app/components/product/ProductDetailClient';
import type { Metadata } from 'next';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const productId = parseInt(id, 10);

  if (isNaN(productId)) {
    return {
      title: 'Product Not Found',
    };
  }

  const product = await fetchProductById(productId);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.title} | E-Commerce Store`,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [product.image],
    },
  };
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
