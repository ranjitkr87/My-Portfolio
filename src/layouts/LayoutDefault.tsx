import React from 'react';
import { SiteHeader } from '../components/sections/SiteHeader.tsx';
import { SiteFooter } from '../components/sections/SiteFooter.tsx';
import { JsonLd } from '../components/seo/JsonLd.tsx';
import { WhatsAppButton } from '../components/ui/WhatsAppButton.tsx';

export interface LayoutDefaultProps {
  children: React.ReactNode;
  pathname?: string;
}

export const LayoutDefault: React.FC<LayoutDefaultProps> = ({
  children,
  pathname = '/',
}) => {
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#16181D] selection:bg-[#2447E5] selection:text-[#FAF8F4] flex flex-col relative">
      {/* Schema.org Structured Data */}
      <JsonLd pathname={pathname} />

      {/* Accessible Skip Link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Persistent Site Header */}
      <SiteHeader />

      {/* Main Landmark */}
      <main id="main-content" tabIndex={-1} className="w-full flex-grow">
        {children}
      </main>

      {/* Persistent Site Footer */}
      <SiteFooter />

      {/* Floating WhatsApp Contact Button */}
      <WhatsAppButton />
    </div>
  );
};
