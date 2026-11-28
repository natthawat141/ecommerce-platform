'use client';

import React from 'react';
import { Toaster } from '@/components/ui/sonner';
import { AuthProvider } from '@/features/auth/auth-context';
import { CartProvider } from '@/features/cart/cart-context';
import { I18nProvider } from '@/features/i18n/i18n-context';
import { CartDrawer } from './cart-drawer';
import { LanguageOverlay } from './language-overlay';
import { SearchDialog } from './search-dialog';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { SmoothScrollProvider } from './smooth-scroll-provider';

export function StorefrontProviders({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <AuthProvider>
        <CartProvider>
          <SmoothScrollProvider>
            <div className="flex min-h-screen w-full flex-col overflow-x-clip">
              <SiteHeader />
              <main id="main-content" className="min-w-0 flex-1 overflow-x-clip">
                {children}
              </main>
              <SiteFooter />
            </div>
            <LanguageOverlay />
            <CartDrawer />
            <SearchDialog />
            <Toaster position="bottom-center" />
          </SmoothScrollProvider>
        </CartProvider>
      </AuthProvider>
    </I18nProvider>
  );
}
