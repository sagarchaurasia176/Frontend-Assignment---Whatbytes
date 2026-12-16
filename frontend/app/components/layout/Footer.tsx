import React from 'react';
import Link from 'next/link';
import { Share2, MessageCircle, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0d5cb6] text-white px-4 py-6 text-center sm:p-8 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
        
        {/* Copyright */}
        <div className="text-sm">
          © 2026 E-Commerce Store. All rights reserved.
        </div>

        {/* Links */}
        <div className="flex gap-6">
          <Link 
            href="/about" 
            className="text-sm hover:text-white/80 transition-colors"
            aria-label="About Us"
          >
            About Us
          </Link>
          <Link 
            href="/contact" 
            className="text-sm hover:text-white/80 transition-colors"
            aria-label="Contact"
          >
            Contact
          </Link>
        </div>

        {/* Social Icons */}
        <div className="flex gap-1 md:gap-4">
          <a
            href="#"
            className="p-3 md:p-0 hover:opacity-80 transition-opacity"
            aria-label="Share"
          >
            <Share2 className="h-5 w-5" />
          </a>
          <a
            href="#"
            className="p-3 md:p-0 hover:opacity-80 transition-opacity"
            aria-label="Message"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
          <a
            href="#"
            className="p-3 md:p-0 hover:opacity-80 transition-opacity"
            aria-label="Favorites"
          >
            <Heart className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
