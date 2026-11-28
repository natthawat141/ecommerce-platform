'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ProductCard } from '@/components/brand/product-card';
import { COLLECTIONS, PRODUCTS } from '@/features/catalog/catalog-data';
import { useI18n } from '@/features/i18n/i18n-context';
import { gsap } from '@/lib/gsap';
import { cn } from '@/lib/utils';

export function CatalogView({ collectionSlug = '' }: { collectionSlug?: string }) {
  const { locale, t, pick } = useI18n();
  const searchParams = useSearchParams();
  const gridRef = useRef<HTMLDivElement | null>(null);

  const queryRitual = searchParams.get('ritual') ?? '';
  const queryOrigin = searchParams.get('origin') ?? '';
  const queryBadge = searchParams.get('badge') ?? '';

  const [ritualOverride, setRitualOverride] = useState<{ key: string; value: string } | null>(null);
  const [originOverride, setOriginOverride] = useState<{ key: string; value: string } | null>(null);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');

  const ritual =
    ritualOverride && ritualOverride.key === queryRitual
      ? ritualOverride.value
      : queryRitual || 'all';
  const origin =
    originOverride && originOverride.key === queryOrigin
      ? originOverride.value
      : queryOrigin || 'all';

  const setRitual = (value: string) => setRitualOverride({ key: queryRitual, value });
  const setOrigin = (value: string) => setOriginOverride({ key: queryOrigin, value });

  const currentCollection = COLLECTIONS.find(c => c.slug === collectionSlug) ?? null;

  const hasActiveFilters =
    ritual !== 'all' || origin !== 'all' || onlyInStock || sortBy !== 'featured';

  const resetAllFilters = () => {
    setRitual('all');
    setOrigin('all');
    setOnlyInStock(false);
    setSortBy('featured');
  };

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];

    if (collectionSlug) {
      list = list.filter(p => p.collectionSlug === collectionSlug);
    }
    if (ritual !== 'all') {
      list = list.filter(p => p.ritual === ritual);
    }
    if (origin !== 'all') {
      list = list.filter(p => p.origin === origin);
    }
    if (queryBadge === 'new') {
      list = list.filter(p => p.badge?.en === 'New');
    } else if (queryBadge === 'best') {
      list = list.filter(p => p.badge?.en === 'Best Seller');
    }
    if (onlyInStock) {
      list = list.filter(p => p.variants.some(v => v.inStock));
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => (a.variants[0]?.priceThb ?? 0) - (b.variants[0]?.priceThb ?? 0));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => (b.variants[0]?.priceThb ?? 0) - (a.variants[0]?.priceThb ?? 0));
    } else if (sortBy === 'name') {
      list.sort((a, b) => pick(a.name).localeCompare(pick(b.name)));
    }

    return list;
  }, [collectionSlug, ritual, origin, queryBadge, onlyInStock, sortBy, pick]);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = el.querySelectorAll('.vmi-product-card');
        if (!cards.length) return;
        gsap.fromTo(
          cards,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
          },
        );
      });
    }, gridRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [collectionSlug, ritual, origin, sortBy, onlyInStock]);

  const title = currentCollection ? pick(currentCollection.name) : t.catalog.allTitle;
  const description = currentCollection
    ? pick(currentCollection.description)
    : t.catalog.allDescription;
  const bannerImg = currentCollection?.bannerImage ?? '/images/hero-boutique.jpg';

  return (
    <div className="flex flex-col">
      {/* Collection Hero */}
      <section className="relative h-[280px] w-full overflow-hidden bg-[#0d1d28] md:h-[380px]">
        <img
          src={bannerImg}
          alt={title}
          className="absolute inset-0 size-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,20,32,0.24) 0%, rgba(0,20,32,0.74) 100%)',
          }}
        />
        <div className="vmi-wrapper relative z-10 flex h-full flex-col justify-end pb-10 text-white">
          <span className="text-label-luxury mb-2 text-white/80">{t.catalog.eyebrow}</span>
          <h1 className="text-serif-large text-white">{title}</h1>
        </div>
      </section>

      {/* Editorial Intro & Clean Borderless Underline Category Tabs */}
      <section className="vmi-wrapper flex flex-col gap-7 pt-9 pb-3">
        <p className="max-w-2xl text-[13.5px] leading-relaxed text-[#4f5358]">
          {description}
        </p>

        <nav
          aria-label="Collection categories"
          className="flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-[#e6e8eb]"
        >
          <Link
            href="/collections"
            data-active={!collectionSlug}
            className={cn(
              'nav-link-luxury py-3 text-[11px] font-semibold tracking-[0.15em] uppercase transition-colors',
              !collectionSlug ? 'text-primary' : 'text-primary/55 hover:text-primary',
            )}
          >
            {t.catalog.allPill}
          </Link>
          {COLLECTIONS.map(col => {
            const isActive = collectionSlug === col.slug;
            return (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                data-active={isActive}
                className={cn(
                  'nav-link-luxury py-3 text-[11px] font-semibold tracking-[0.15em] uppercase transition-colors',
                  isActive ? 'text-primary' : 'text-primary/55 hover:text-primary',
                )}
              >
                {pick(col.name)}
              </Link>
            );
          })}
        </nav>
      </section>

      {/* Airy Minimalist Filter & Sort Bar */}
      <section className="vmi-wrapper flex flex-wrap items-center justify-between gap-4 py-4">
        <div className="flex flex-wrap items-center gap-5">
          <span className="text-xs font-semibold tracking-[0.04em] text-primary">
            {filtered.length} {t.catalog.productsCount}
          </span>

          <Select value={ritual} onValueChange={setRitual}>
            <SelectTrigger className="h-9 min-w-[165px] rounded-none border-0 border-b border-[#d8dce0] bg-transparent px-1 text-xs shadow-none hover:border-primary focus-visible:ring-0">
              <SelectValue placeholder={t.catalog.allRituals} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">{t.catalog.allRituals}</SelectItem>
                <SelectItem value="cellular-longevity">{t.tabs.cellularLongevity}</SelectItem>
                <SelectItem value="morning-vitality">{t.tabs.dailyVitality}</SelectItem>
                <SelectItem value="skin-radiance">{t.tabs.skinRadiance}</SelectItem>
                <SelectItem value="evening-restoration">
                  {locale === 'th' ? 'ฟื้นฟูยามค่ำคืน' : 'Evening Restoration'}
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select value={origin} onValueChange={setOrigin}>
            <SelectTrigger className="h-9 min-w-[150px] rounded-none border-0 border-b border-[#d8dce0] bg-transparent px-1 text-xs shadow-none hover:border-primary focus-visible:ring-0">
              <SelectValue placeholder={t.catalog.allOrigins} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">{t.catalog.allOrigins}</SelectItem>
                <SelectItem value="swiss-alps">{locale === 'th' ? 'เทือกเขาแอลป์' : 'Alpine Reserve'}</SelectItem>
                <SelectItem value="himalayan-ridge">{locale === 'th' ? 'เทือกเขาหิมาลัย' : 'Himalayan Ridge'}</SelectItem>
                <SelectItem value="kyoto-uji">{locale === 'th' ? 'อูจิ เกียวโต' : 'Kyoto & Uji'}</SelectItem>
                <SelectItem value="nordic-marine">{locale === 'th' ? 'ทะเลเหนือนอร์ดิก' : 'Nordic Marine'}</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          <div className="flex items-center gap-2">
            <Checkbox
              id="in-stock"
              checked={onlyInStock}
              onCheckedChange={v => setOnlyInStock(Boolean(v))}
            />
            <Label htmlFor="in-stock" className="cursor-pointer text-xs font-normal text-[#4f5358]">
              {t.catalog.onlyInStock}
            </Label>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="cursor-pointer text-xs text-primary/75 underline underline-offset-4 transition-colors hover:text-primary"
            >
              {t.catalog.resetFilters}
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <span className="text-xs text-muted-foreground">{t.catalog.sortBy}</span>
          <Select value={sortBy} onValueChange={v => setSortBy(v as typeof sortBy)}>
            <SelectTrigger className="h-9 min-w-[165px] rounded-none border-0 border-b border-[#d8dce0] bg-transparent px-1 text-xs shadow-none hover:border-primary focus-visible:ring-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="featured">{t.catalog.sortFeatured}</SelectItem>
                <SelectItem value="price-asc">{t.catalog.sortPriceAsc}</SelectItem>
                <SelectItem value="price-desc">{t.catalog.sortPriceDesc}</SelectItem>
                <SelectItem value="name">{t.catalog.sortName}</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </section>

      {/* Product Grid */}
      <section className="vmi-wrapper pt-5 pb-20">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-16 text-center">
            <p className="text-serif-medium text-primary">{t.catalog.emptyState}</p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="cursor-pointer text-xs font-medium tracking-[0.1em] uppercase text-primary underline underline-offset-4"
            >
              {t.catalog.resetFilters}
            </button>
          </div>
        ) : (
          <div
            ref={gridRef}
            className="grid grid-cols-2 gap-x-3.5 gap-y-10 md:grid-cols-3 lg:grid-cols-4"
          >
            {filtered.map((product, idx) => (
              <ProductCard key={product.id} product={product} priority={idx < 8} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
