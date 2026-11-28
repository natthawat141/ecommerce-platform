'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { ProductCard } from '@/components/brand/product-card';
import { PRODUCTS, formatThb } from '@/features/catalog/catalog-data';
import { useCart } from '@/features/cart/cart-context';
import { useI18n } from '@/features/i18n/i18n-context';
import { cn } from '@/lib/utils';

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { locale, t, pick } = useI18n();
  const { addItem, currency } = useCart();

  const product = PRODUCTS.find(p => p.slug === slug) ?? null;

  const [selectedVariantId, setSelectedVariantId] = useState(
    product?.variants[0]?.id ?? '',
  );
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [expandedBio, setExpandedBio] = useState(false);

  if (!product) {
    return (
      <div className="vmi-wrapper flex flex-col items-center gap-5 py-28 text-center">
        <h1 className="text-serif-medium text-primary">Formulation Not Found</h1>
        <Button asChild>
          <Link href="/collections">{t.nav.allElixirs}</Link>
        </Button>
      </div>
    );
  }

  const selectedVariant =
    product.variants.find(v => v.id === selectedVariantId) ?? product.variants[0];
  const gallery = product.galleryImages;
  const activeImg = gallery[selectedImageIdx] ?? product.featuredImage;
  const related = PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="flex flex-col bg-background">
      {/* Main 50/50 Edge-to-Edge Studio Split inspired by Longines */}
      <section className="grid grid-cols-1 border-b border-[#e9eaec] lg:min-h-[calc(100vh-104px)] lg:grid-cols-2">
        {/* Left: Calm Full-Bleed Studio Canvas */}
        <div className="relative flex flex-col justify-between bg-[#eeeeee] px-6 py-7 sm:px-10 lg:px-14">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11.5px] text-[#66696e]"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <span>–</span>
            <Link href="/collections" className="transition-colors hover:text-primary">
              {t.nav.collections}
            </Link>
            <span>–</span>
            <Link
              href={`/collections/${product.collectionSlug}`}
              className="transition-colors hover:text-primary"
            >
              {pick(product.collectionName)}
            </Link>
            <span>–</span>
            <span className="text-primary">{product.refCode}</span>
          </nav>

          <div className="mx-auto my-8 flex w-full max-w-[460px] flex-1 items-center justify-center">
            <img
              src={activeImg}
              alt={pick(product.name)}
              className="max-h-[540px] w-full object-contain"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] tracking-[0.06em] text-[#66696e]">
              {product.refCode}
            </span>

            {gallery.length > 1 && (
              <div className="flex items-center gap-2">
                {gallery.map((url, idx) => (
                  <button
                    key={url}
                    type="button"
                    aria-label={`View studio photo ${idx + 1}`}
                    onClick={() => setSelectedImageIdx(idx)}
                    className={cn(
                      'size-10 cursor-pointer overflow-hidden border bg-white transition-all',
                      selectedImageIdx === idx
                        ? 'border-primary opacity-100'
                        : 'border-transparent opacity-65 hover:opacity-100',
                    )}
                  >
                    <img
                      src={url}
                      alt={`${pick(product.name)} angle ${idx + 1}`}
                      className="size-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Clean Breathable Specification Column */}
        <div className="flex flex-col justify-center bg-[#fafafa] px-7 py-12 sm:px-14 lg:px-20 xl:px-28">
          <div className="mx-auto flex w-full max-w-[440px] flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h1 className="text-[22px] font-bold tracking-[0.05em] uppercase text-primary sm:text-[26px]">
                {pick(product.name)}
              </h1>
              <p className="text-[13px] leading-relaxed text-[#5c6066]">
                {pick(product.subtitle)} · {product.refCode}
              </p>

              <button
                type="button"
                onClick={() => setExpandedBio(prev => !prev)}
                className="w-fit cursor-pointer text-[12px] font-medium text-primary underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                {expandedBio
                  ? locale === 'th'
                    ? 'ซ่อนรายละเอียด'
                    : 'Show less'
                  : locale === 'th'
                    ? 'อ่านรายละเอียด'
                    : 'Read more'}
              </button>

              {expandedBio && (
                <p className="pt-1 text-[13px] leading-relaxed text-foreground">
                  {pick(product.description)}
                </p>
              )}
            </div>

            {/* Minimal Single-Line Size / Bottle Format Selector */}
            <div className="flex flex-col gap-2">
              <span className="text-[12px] text-[#5c6066]">{t.product.flaconFormat}:</span>
              <ToggleGroup
                type="single"
                value={selectedVariant?.id}
                onValueChange={val => {
                  if (val) setSelectedVariantId(val);
                }}
                spacing={2}
                className="flex flex-wrap justify-start"
              >
                {product.variants.map(v => (
                  <ToggleGroupItem
                    key={v.id}
                    value={v.id}
                    variant="outline"
                    className="h-9 rounded-none border-[#d4d6d9] bg-white px-4 text-xs font-medium text-primary data-[state=on]:border-primary data-[state=on]:bg-white data-[state=on]:font-semibold data-[state=on]:text-primary"
                  >
                    {pick(v.volumeLabel)}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            {/* Calm Bold Price + Clean Single-Text Action Button */}
            <div className="flex flex-col gap-3">
              <div className="text-[19px] font-semibold tabular-nums text-primary">
                {formatThb(selectedVariant?.priceThb ?? 0, currency)}
              </div>

              <Button
                className="h-12 w-full text-[12px] font-medium tracking-[0.08em] text-white"
                onClick={() => addItem(product, selectedVariant, 1, true)}
              >
                {t.product.addToBag}
              </Button>

              <p className="text-[11px] text-[#66696e]">
                {pick(selectedVariant.volumeLabel)} · {selectedVariant.servings}{' '}
                {t.product.servings} · {t.product.vatIncluded}
              </p>
            </div>

            {/* Clean Thumbnails Summary */}
            <div className="flex flex-col gap-2.5 border-t border-[#e4e6e8] pt-6">
              <span className="text-[12px] text-[#5c6066]">
                {locale === 'th'
                  ? `มีให้เลือก ${product.variants.length} รูปแบบการบรรจุ`
                  : `Available in ${product.variants.length} bottle formats`}
              </span>
              <div className="flex items-center gap-2.5">
                {gallery.slice(0, 3).map((url, idx) => (
                  <button
                    key={url}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={cn(
                      'size-14 cursor-pointer overflow-hidden border bg-[#eeeeee] transition-all',
                      selectedImageIdx === idx
                        ? 'border-primary'
                        : 'border-transparent opacity-70 hover:opacity-100',
                    )}
                  >
                    <img
                      src={url}
                      alt={`${pick(product.name)} option ${idx + 1}`}
                      className="size-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calm Below-the-Fold Technical Dossier */}
      <section className="vmi-wrapper max-w-4xl py-16">
        <h2 className="text-serif-medium mb-6 text-primary">
          {locale === 'th' ? 'ข้อมูลสารสกัดและศาสตร์การผลิต' : 'Formulation Dossier'}
        </h2>
        <Accordion type="single" collapsible defaultValue="actives" className="w-full">
          <AccordionItem value="actives">
            <AccordionTrigger className="text-xs font-semibold tracking-[0.08em] uppercase text-primary">
              {t.product.dossier.actives}
            </AccordionTrigger>
            <AccordionContent className="text-[13.5px] leading-relaxed text-[#44474b]">
              {pick(product.activeCompounds)}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="extraction">
            <AccordionTrigger className="text-xs font-semibold tracking-[0.08em] uppercase text-primary">
              {t.product.dossier.extraction}
            </AccordionTrigger>
            <AccordionContent className="text-[13.5px] leading-relaxed text-[#44474b]">
              {pick(product.extractionMethod)}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="origin">
            <AccordionTrigger className="text-xs font-semibold tracking-[0.08em] uppercase text-primary">
              {t.product.dossier.origin}
            </AccordionTrigger>
            <AccordionContent className="text-[13.5px] leading-relaxed text-[#44474b]">
              {pick(product.terroir)}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="ritual">
            <AccordionTrigger className="text-xs font-semibold tracking-[0.08em] uppercase text-primary">
              {t.product.dossier.ritual}
            </AccordionTrigger>
            <AccordionContent className="text-[13.5px] leading-relaxed text-[#44474b]">
              {pick(product.dosageRitual)} — {pick(product.shelfLife)}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* Related Shelf */}
      <section className="vmi-wrapper border-t py-14 pb-20">
        <div className="mb-7 flex items-baseline justify-between">
          <h2 className="text-serif-medium text-primary">{t.product.relatedHeading}</h2>
          <Link href="/collections" className="cta-underline text-primary">
            {t.product.viewAll}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 md:grid-cols-4">
          {related.map(rel => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}
