'use client';

import React, { useEffect } from 'react';
import type { Locale } from '@vmi/contracts';
import { ChevronLeft, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { VmiLogo } from '@/components/brand/vmi-logo';
import { useCart } from '@/features/cart/cart-context';
import { useI18n } from '@/features/i18n/i18n-context';

const LANGUAGE_ITEMS: Array<{ value: Locale; code: string; label: string }> = [
  { value: 'th', code: 'TH', label: 'ภาษาไทย' },
  { value: 'en', code: 'ENG', label: 'English' },
];

export function LanguageOverlay() {
  const { locale, setLocale, languageOverlayOpen, setLanguageOverlayOpen } = useI18n();
  const { currency, setCurrency } = useCart();

  useEffect(() => {
    if (!languageOverlayOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLanguageOverlayOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [languageOverlayOpen, setLanguageOverlayOpen]);

  const handleSelectLocale = (next: Locale) => {
    setLocale(next);
    setLanguageOverlayOpen(false);
  };

  return (
    <>
      {/* Blurred Viewport Scrim */}
      <div
        aria-hidden={!languageOverlayOpen}
        onClick={() => setLanguageOverlayOpen(false)}
        className={cn(
          'fixed inset-0 z-[70] bg-[#06141e]/42 backdrop-blur-md transition-opacity duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]',
          languageOverlayOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0',
        )}
      />

      {/* Full-Width Top Curtain Language Switcher */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={locale === 'th' ? 'เลือกภาษา' : 'Select Language'}
        aria-hidden={!languageOverlayOpen}
        className={cn(
          'fixed top-0 right-0 left-0 z-[75] border-b border-[#00283c]/10 bg-[#f6f5f2] text-primary shadow-[0_24px_70px_rgba(0,22,36,0.18)] transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]',
          languageOverlayOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-full opacity-0',
        )}
      >
        {/* Curtain Top Navigation Bar: Back | Centered Crest | Close */}
        <div className="vmi-wrapper flex items-center justify-between pt-5 pb-3">
          <button
            type="button"
            aria-label={locale === 'th' ? 'ย้อนกลับ' : 'Back'}
            onClick={() => setLanguageOverlayOpen(false)}
            className="flex size-8 cursor-pointer items-center justify-center text-primary/75 transition-opacity hover:opacity-55"
          >
            <ChevronLeft className="size-4 stroke-[1.35]" />
          </button>

          <VmiLogo tone="dark" className="h-[36px] w-auto" />

          <button
            type="button"
            aria-label={locale === 'th' ? 'ปิดหน้าต่างเลือกภาษา' : 'Close language selector'}
            onClick={() => setLanguageOverlayOpen(false)}
            className="flex size-8 cursor-pointer items-center justify-center text-primary/75 transition-opacity hover:opacity-55"
          >
            <X className="size-4 stroke-[1.35]" />
          </button>
        </div>

        {/* Centered Editorial Heading + Horizontal Options */}
        <div className="vmi-wrapper flex flex-col items-center pt-4 pb-12 text-center sm:pb-14">
          <h2 className="mb-10 text-[15px] font-medium tracking-[0.04em] text-primary">
            {locale === 'th' ? 'เลือกภาษา' : 'Select Language'}
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-12 sm:gap-24">
            {LANGUAGE_ITEMS.map(item => {
              const active = locale === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  data-locale={item.value}
                  onClick={() => handleSelectLocale(item.value)}
                  className="group relative flex cursor-pointer items-baseline gap-3.5 pb-2.5 transition-opacity duration-300 hover:opacity-80"
                >
                  <span
                    className={cn(
                      'font-serif-display text-2xl tracking-[0.06em] transition-colors sm:text-[26px]',
                      active ? 'text-primary' : 'text-primary/65 group-hover:text-primary',
                    )}
                  >
                    {item.code}
                  </span>
                  <span
                    className={cn(
                      'text-[13px] tracking-[0.02em] transition-colors',
                      active
                        ? 'font-medium text-primary'
                        : 'text-primary/65 group-hover:text-primary',
                    )}
                  >
                    {item.label}
                  </span>

                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute bottom-0 left-1/2 h-px w-8 -translate-x-1/2 bg-primary transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]',
                      active ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-75 group-hover:opacity-50',
                    )}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-[11.5px] text-primary/60">
            <span>
              {locale === 'th'
                ? 'ตัวเลือกปัจจุบัน: ภาษาไทย · แสดงเนื้อหาเว็บไซต์เป็นภาษาไทย'
                : 'Current Selection: English · Displaying storefront in English'}
            </span>
            <span aria-hidden="true">·</span>
            <div className="inline-flex items-center gap-2">
              <span>{locale === 'th' ? 'สกุลเงิน:' : 'Currency:'}</span>
              {(
                [
                  { code: 'THB', label: 'THB (฿)' },
                  { code: 'USD', label: 'USD ($)' },
                ] as const
              ).map(item => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setCurrency(item.code)}
                  className={cn(
                    'cursor-pointer px-1 transition-colors',
                    currency === item.code
                      ? 'font-semibold text-primary underline underline-offset-4'
                      : 'hover:text-primary',
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
