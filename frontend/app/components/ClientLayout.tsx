'use client';

import React from 'react';
import { usePathname, useSearchParams, useRouter } from 'next/navigation';
import { useCallback } from 'react';
import Header from './layout/Header';
import Footer from './layout/Footer';

interface ClientLayoutProps {
  children: React.ReactNode;
}

const ClientLayout: React.FC<ClientLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const handleSearch = useCallback((query: string) => {
    // Only handle search on home page
    if (pathname === '/') {
      const params = new URLSearchParams(searchParams.toString());
      
      if (query === '') {
        params.delete('search');
      } else {
        params.set('search', query);
      }

      const queryString = params.toString();
      router.push(`${pathname}${queryString ? `?${queryString}` : ''}`, {
        scroll: false,
      });
    }
  }, [pathname, searchParams, router]);

  return (
    <>
      <Header onSearch={handleSearch} />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
};

export default ClientLayout;
