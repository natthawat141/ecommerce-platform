'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import type { Product } from '@vmi/contracts';
import { Badge } from '@/components/ui/badge';
import { formatThb } from '@/features/catalog/catalog-data';
import { useCart } from '@/features/cart/cart-context';
import { useI18n } from '@/features/i18n/i18n-context';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { t, pick } = useI18n();
  const { addItem, currency } = useCart();

  const defaultVariant = product.variants[0];
  const inStock = defaultVariant?.inStock ?? true;

  return (
    <article className="vmi-product-card group/card flex min-w-0 flex-col">
      <div className="group relative aspect-[4/5] overflow-hidden bg-[#f4f4f4]">
        <Link
          href={`/product/${product.slug}`}
          className="relative block size-full"
          aria-label={pick(product.name)}
        >
          <img
            src={product.featuredImage}
            alt={pick(product.name)}
            loading={priority ? 'eager' : 'lazy'}
            className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <img
            src={product.detailImage}
            alt={`${pick(product.name)} detail`}
            loading="lazy"
            className="absolute inset-0 size-full object-cover opacity-0 transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.05] group-hover:opacity-100"
          />
        </Link>

        {product.badge && (
          <Badge
            variant="outline"
            className="absolute top-3 left-3 z-10 border-[#d8dce0] bg-background/95 px-2.5 py-0.5 text-[9.5px] font-semibold tracking-[0.12em] uppercase text-primary backdrop-blur-xs"
          >
            {pick(product.badge)}
          </Badge>
        )}

        {/* Desktop Split Slide-Up Quick-Add Bar */}
        <button
          type="button"
          disabled={!inStock}
          onClick={() => addItem(product, defaultVariant, 1, true)}
          className="absolute right-0 bottom-0 left-0 z-10 hidden translate-y-full cursor-pointer items-center justify-center gap-2 border-t border-white/25 bg-[#00283c]/92 py-2.5 text-[10.5px] font-medium tracking-[0.16em] uppercase text-white backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:bg-[#0b3e5a] disabled:cursor-not-allowed disabled:opacity-50 md:flex md:group-hover:translate-y-0"
        >
          <ShoppingBag className="size-3.5" />
          <span>{inStock ? t.product.addToBag : t.product.exploreFormulation}</span>
        </button>
      </div>

      <div className="flex flex-col gap-1 pt-3.5">
        <Link
          href={`/product/${product.slug}`}
          className="text-[11.5px] font-bold tracking-[0.08em] uppercase text-primary transition-colors duration-300 group-hover/card:text-primary/70"
        >
          {pick(product.name)}
        </Link>
        <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
          {pick(product.subtitle)}
        </p>
        <div className="pt-1 text-[13px] font-medium tabular-nums text-foreground">
          {formatThb(defaultVariant?.priceThb ?? 0, currency)}
        </div>
        <Link
          href={`/product/${product.slug}`}
          className="cta-underline mt-1 w-fit text-primary"
        >
          {inStock ? t.product.shopNow : t.product.exploreFormulation}
        </Link>
      </div>
    </article>
  );
}
