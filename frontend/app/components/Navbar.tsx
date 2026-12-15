import React from 'react';
import { Search, ShoppingCart } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-[#0d5cb6] h-[82px] px-8 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center">
        <h1 className="text-white text-[32px] font-bold tracking-tight">
          Logo
        </h1>
      </div>

      {/* Search Bar */}
      <div className="flex-1 max-w-[320px] mx-8">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-white/70" />
          </div>
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full h-[48px] pl-12 pr-4 bg-transparent border border-white/30 rounded-lg text-white placeholder:text-white/70 focus:outline-none focus:border-white/50 transition-colors"
          />
        </div>
      </div>

      {/* Cart Button */}
      <button className="bg-[#0a4a94] hover:bg-[#083d7a] h-[48px] px-6 rounded-lg flex items-center gap-2 text-white font-medium transition-colors">
        <ShoppingCart className="h-5 w-5" />
        <span>Cart</span>
      </button>
    </nav>
  );
};

export default Navbar;
