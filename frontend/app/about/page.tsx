import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'About Us | E-Commerce Store',
  description: 'Learn more about our e-commerce store',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[96rem] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-[#0d5cb6] mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back to Home</span>
      </Link>

      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-8">About Us</h1>
        
        <div className="prose prose-lg">
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            Welcome to our E-Commerce Store, your one-stop destination for quality products 
            at competitive prices. We are dedicated to providing an exceptional shopping 
            experience with a wide selection of electronics, clothing, and home goods.
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-8 sm:mt-12 mb-4">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our mission is to make online shopping easy, convenient, and enjoyable for everyone. 
            We carefully curate our product selection to ensure quality and value for our customers.
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-8 sm:mt-12 mb-4">Why Choose Us?</h2>
          <ul className="space-y-4 text-gray-600">
            <li className="flex items-start gap-3">
              <span className="text-[#0d5cb6] font-bold">✓</span>
              <span>Wide selection of products across multiple categories</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#0d5cb6] font-bold">✓</span>
              <span>Competitive prices and regular discounts</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#0d5cb6] font-bold">✓</span>
              <span>Fast and reliable shipping</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#0d5cb6] font-bold">✓</span>
              <span>Secure payment options</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#0d5cb6] font-bold">✓</span>
              <span>Excellent customer service</span>
            </li>
          </ul>

          <div className="mt-8 sm:mt-12 p-4 sm:p-8 bg-[#0d5cb6] rounded-xl text-white">
            <h3 className="text-2xl font-bold mb-4">Get in Touch</h3>
            <p className="mb-6">
              Have questions? We'd love to hear from you! Visit our contact page 
              or reach out to us through social media.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-white text-[#0d5cb6] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
