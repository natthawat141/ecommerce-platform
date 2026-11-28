'use client';

import React, { useMemo } from 'react';
import { PRODUCTS } from '@/features/catalog/catalog-data';
import { useI18n } from '@/features/i18n/i18n-context';
import { HeritageBanner } from '@/components/brand/heritage-banner';
import { HeroParallax } from '@/components/brand/hero-parallax';
import { ProductCarousel, type CarouselTab } from '@/components/brand/product-carousel';
import { ProductRevealShowcase } from '@/components/brand/product-reveal-showcase';
import { SplitEditorial } from '@/components/brand/split-editorial';
import { WorldGrid } from '@/components/brand/world-grid';

export default function HomePage() {
  const { t } = useI18n();

  const primaryTabs = useMemo<CarouselTab[]>(() => {
    const giftProducts = PRODUCTS.filter(p =>
      ['vmi-sr-01', 'vmi-sr-90', 'vmi-sr-rad01', 'vmi-cc-01', 'vmi-gs-01'].includes(p.id),
    );
    const reserveProducts = PRODUCTS.filter(p => p.collectionSlug === 'signature-reserve');
    const newProducts = PRODUCTS.filter(p => p.badge?.en === 'New');
    const bestProducts = PRODUCTS.filter(p => p.badge?.en === 'Best Seller');

    return [
      { id: 'gifts', label: t.tabs.giftSets, products: giftProducts },
      { id: 'reserve', label: t.tabs.signatureReserve, products: reserveProducts },
      { id: 'new', label: t.tabs.newArrivals, products: newProducts },
      { id: 'best', label: t.tabs.bestSellers, products: bestProducts },
    ];
  }, [t]);

  const secondaryTabs = useMemo<CarouselTab[]>(() => {
    return [
      {
        id: 'vitality',
        label: t.tabs.dailyVitality,
        products: PRODUCTS.filter(p => p.collectionSlug === 'daily-vitality'),
      },
      {
        id: 'radiance',
        label: t.tabs.skinRadiance,
        products: PRODUCTS.filter(p => p.collectionSlug === 'skin-radiance'),
      },
    ];
  }, [t]);

  const tertiaryTabs = useMemo<CarouselTab[]>(() => {
    return [
      {
        id: 'classics',
        label: t.tabs.cellarClassics,
        products: PRODUCTS.filter(p => p.collectionSlug === 'cellar-classics'),
      },
      {
        id: 'cellular',
        label: t.tabs.cellularLongevity,
        products: PRODUCTS.filter(p => p.ritual === 'cellular-longevity'),
      },
    ];
  }, [t]);

  return (
    <div className="flex flex-col">
      <HeroParallax />

      <ProductCarousel tabs={primaryTabs} />

      <SplitEditorial
        items={[
          {
            title: t.splits.morningTitle,
            cta: t.splits.morningCta,
            href: '/collections?ritual=morning-vitality',
            image: '/images/editorial-vitality.jpg',
            alt: t.splits.morningTitle,
          },
          {
            title: t.splits.radianceTitle,
            cta: t.splits.radianceCta,
            href: '/collections?ritual=skin-radiance',
            image: '/images/editorial-radiance.jpg',
            alt: t.splits.radianceTitle,
          },
        ]}
      />

      <ProductCarousel tabs={secondaryTabs} />

      <ProductRevealShowcase />

      <HeritageBanner />

      <ProductCarousel tabs={tertiaryTabs} />

      <SplitEditorial
        items={[
          {
            title: t.splits.alpineTitle,
            cta: t.splits.alpineCta,
            href: '/collections/daily-vitality',
            image: '/images/feature-spirit.jpg',
            alt: t.splits.alpineTitle,
          },
          {
            title: t.splits.goldTitle,
            cta: t.splits.goldCta,
            href: '/product/imperial-gold-swiftlet-reserve',
            image: '/images/feature-master.jpg',
            alt: t.splits.goldTitle,
          },
        ]}
      />

      <WorldGrid />
    </div>
  );
}
