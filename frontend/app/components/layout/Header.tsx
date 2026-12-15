'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, X } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useAppSelector } from '@/app/store/hooks';
import { selectCartItemCount } from '@/app/store/cartSlice';

interface HeaderProps {
  onSearch?: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch }) => {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const cartItemCount = useAppSelector(selectCartItemCount);
  const isFirstRender = useRef(true);

  // Sync search input with URL parameter (only on mount and URL changes)
  useEffect(() => {
    const urlSearch = searchParams.get('search') || '';
    setSearchQuery(urlSearch);
  }, [searchParams]);

  // Debounce search - filter as user types (after 500ms pause)
  useEffect(() => {
    // Skip the first render to avoid initial API call
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const timer = setTimeout(() => {
      if (onSearch) {
        onSearch(searchQuery);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]); // Only depend on searchQuery, not onSearch

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  return (
    <header className="bg-[#0d5cb6] h-[82px] px-8 flex items-center justify-between shadow-md">
      {/* Logo */}
      <Link href="/" className="flex items-center">
        <h1 className="text-white text-[32px] font-bold tracking-tight hover:opacity-90 transition-opacity">
          Logo
        </h1>
      </Link>

      {/* Search Bar */}
      <div className="flex-1 max-w-[320px] mx-8">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-white/70" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for products..."
            className="w-full h-[48px] pl-12 pr-12 bg-transparent border border-white/30 rounded-lg text-white placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
            aria-label="Search for products"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-white/70 hover:text-white transition-colors"
              aria-label="Clear search"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Cart Button with Badge */}
      <Link href="/cart">
        <button className="relative bg-[#0a4a94] hover:bg-[#083d7a] h-[48px] px-6 rounded-lg flex items-center gap-2 text-white font-medium transition-colors">
          <ShoppingCart className="h-5 w-5" />
          <span>Cart</span>
          {cartItemCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
              {cartItemCount > 99 ? '99+' : cartItemCount}
            </span>
          )}
        </button>
      </Link>
    </header>
  );
};

export default Header;
