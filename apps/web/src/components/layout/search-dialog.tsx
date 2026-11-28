'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { PRODUCTS, formatThb } from '@/features/catalog/catalog-data';
import { useCart } from '@/features/cart/cart-context';
import { useI18n } from '@/features/i18n/i18n-context';
import { cn } from '@/lib/utils';

const POPULAR_PRODUCT_IDS = ['vmi-sr-01', 'vmi-sr-90', 'vmi-sr-rad01', 'vmi-cc-01'];

export function SearchDialog() {
  const { locale, t, pick } = useI18n();
  const { searchOpen, setSearchOpen, currency } = useCart();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, setSearchOpen]);

  const displayProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length === 0) {
      return PRODUCTS.filter(p => POPULAR_PRODUCT_IDS.includes(p.id));
    }
    return PRODUCTS.filter(p => {
      const hay = [
        p.name.en,
        p.name.th,
        p.subtitle.en,
        p.subtitle.th,
        p.activeCompounds.en,
        p.activeCompounds.th,
        p.refCode,
        ...p.variants.map(v => v.sku),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    }).slice(0, 8);
  }, [query]);

  const quickTags =
    locale === 'th'
      ? ['โสมป่า', 'ถั่งเช่า', 'แอสตาแซนธิน', 'ทองคำ 24K']
      : ['Panax', 'Cordyceps', 'Astaxanthin', '24K Gold'];

  if (!searchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.whatLookingFor}
      className="fixed inset-0 z-[80] overflow-y-auto bg-white text-primary"
    >
      {/* Top Close Control matching Longines Search Overlay */}
      <div className="vmi-wrapper flex justify-end pt-6">
        <button
          type="button"
          aria-label="Close search"
          onClick={() => setSearchOpen(false)}
          className="flex size-10 cursor-pointer items-center justify-center border border-[#d6d6d6] bg-white text-primary transition-colors hover:border-primary"
        >
          <X className="size-4 stroke-[1.4]" />
        </button>
      </div>

      {/* Centered "What are you looking for?" + Clean Input + Button */}
      <div className="vmi-wrapper flex flex-col items-center pt-4 pb-12">
        <h2 className="font-serif-display mb-7 text-center text-3xl font-semibold tracking-[-0.01em] text-primary sm:text-[38px]">
          {t.nav.whatLookingFor}
        </h2>

        <form
          onSubmit={e => e.preventDefault()}
          className="flex w-full max-w-[540px] items-stretch gap-2"
        >
          <div className="flex h-12 flex-1 items-center border border-[#d6d6d6] bg-white px-4 focus-within:border-primary">
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={t.nav.searchPlaceholder}
              autoFocus
              className="w-full bg-transparent text-[13.5px] text-primary placeholder:text-[#7a7d82] focus:outline-none"
            />
            <Search className="ml-2 size-4 shrink-0 text-primary/70 stroke-[1.5]" />
          </div>

          <button
            type="submit"
            className={cn(
              'h-12 shrink-0 cursor-pointer px-8 text-[12px] font-medium tracking-[0.06em] transition-colors',
              query.trim().length > 0
                ? 'bg-primary text-white hover:bg-[#0b3e5a]'
                : 'bg-[#d4d4d4] text-white hover:bg-[#bcbcbc]',
            )}
          >
            {t.nav.searchAction}
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#66696e]">
          {quickTags.map(tag => (
            <button
              key={tag}
              type="button"
              onClick={() => setQuery(tag)}
              className="cursor-pointer px-2 py-0.5 transition-colors hover:text-primary hover:underline hover:underline-offset-4"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Popular Searches / Filtered Results Grid */}
      <div className="vmi-wrapper pb-20">
        <div className="mb-7 flex items-center gap-6">
          <h3 className="shrink-0 text-[12px] font-bold tracking-[0.02em] text-primary">
            {query.trim().length > 0
              ? locale === 'th'
                ? `ผลการค้นหา (${displayProducts.length})`
                : `Search Results (${displayProducts.length})`
              : t.nav.popularSearches}
          </h3>
          <div className="h-px flex-1 bg-[#e5e5e5]" />
        </div>

        {displayProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {displayProducts.map(item => (
              <Link
                key={item.id}
                href={`/product/${item.slug}`}
                onClick={() => setSearchOpen(false)}
                className="group flex flex-col"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#eeeeee]">
                  <img
                    src={item.featuredImage}
                    alt={pick(item.name)}
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  {item.badge && (
                    <Badge
                      variant="outline"
                      className="absolute top-3 left-3 border-[#dedede] bg-white px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.04em] text-primary"
                    >
                      {pick(item.badge)}
                    </Badge>
                  )}
                </div>

                <div className="flex flex-col gap-1 pt-3.5">
                  <span className="text-[11.5px] font-bold tracking-[0.06em] uppercase text-primary">
                    {pick(item.name)}
                  </span>
                  <span className="line-clamp-2 text-xs text-[#66696e]">
                    {pick(item.subtitle)}
                  </span>
                  <span className="pt-1 text-[13px] font-medium tabular-nums text-primary">
                    {formatThb(item.variants[0]?.priceThb ?? 0, currency)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="py-10 text-center text-sm text-[#66696e]">
            {t.nav.noSearchResults}
          </p>
        )}
      </div>
    </div>
  );
}
