'use client';

import React from 'react';
import Link from 'next/link';
import { Minus, Plus, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { formatThb } from '@/features/catalog/catalog-data';
import { useCart } from '@/features/cart/cart-context';
import { useI18n } from '@/features/i18n/i18n-context';

export function CartDrawer() {
  const { locale, t, pick } = useI18n();
  const {
    items,
    totalQuantity,
    subtotalThb,
    currency,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeItem,
  } = useCart();

  const quantityLabel =
    locale === 'th'
      ? `${totalQuantity} ขวด`
      : `${totalQuantity} ${totalQuantity === 1 ? 'bottle' : 'bottles'}`;

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 border-l border-[#e2e5e8] bg-white p-0 shadow-[0_24px_70px_rgba(0,22,36,0.16)] sm:max-w-[440px]"
      >
        <SheetHeader className="border-b border-[#eeeeee] px-6 py-5 text-left">
          <div className="flex items-baseline gap-2.5 pr-8">
            <SheetTitle className="font-serif-display text-2xl font-normal text-primary">
              {t.cart.title}
            </SheetTitle>
            <span className="text-xs text-[#66696e]">({quantityLabel})</span>
          </div>
          <SheetDescription className="sr-only">
            {t.cart.chilledNotice}
          </SheetDescription>
        </SheetHeader>

        <div className="flex items-center gap-2.5 border-b border-[#eeeeee] bg-[#f7f7f7] px-6 py-3 text-xs text-primary/80">
          <Truck className="size-3.5 shrink-0 stroke-[1.35]" />
          <span>{t.cart.chilledNotice}</span>
        </div>

        {items.length > 0 ? (
          <>
            <div className="flex flex-1 flex-col divide-y divide-[#eeeeee] overflow-y-auto px-6">
              {items.map(item => (
                <div
                  key={item.variantId}
                  className="grid grid-cols-[88px_1fr] gap-4 py-5"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="aspect-[4/5] overflow-hidden bg-[#f4f4f4]"
                  >
                    <img
                      src={item.image}
                      alt={pick(item.name)}
                      className="size-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-col justify-between gap-2">
                    <div className="flex flex-col gap-1">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="text-xs font-bold tracking-[0.06em] uppercase text-primary transition-opacity hover:opacity-75"
                      >
                        {pick(item.name)}
                      </Link>
                      <p className="text-[11.5px] leading-relaxed text-[#66696e]">
                        <span>{pick(item.volumeLabel)}</span>
                        <span className="mx-1.5">·</span>
                        <span className="whitespace-nowrap">{item.sku}</span>
                      </p>
                      <p className="pt-0.5 text-[13px] font-semibold tabular-nums text-primary">
                        {formatThb(item.unitPriceThb * item.quantity, currency)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="inline-flex items-center border border-[#dcdcdc] bg-white">
                        <button
                          type="button"
                          className="flex size-7 cursor-pointer items-center justify-center text-primary transition-colors hover:bg-[#f4f4f4]"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="min-w-7 text-center text-xs font-medium tabular-nums text-primary">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="flex size-7 cursor-pointer items-center justify-center text-primary transition-colors hover:bg-[#f4f4f4]"
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        className="cursor-pointer text-[11.5px] text-[#66696e] underline underline-offset-4 transition-colors hover:text-primary"
                      >
                        {t.cart.remove}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3.5 border-t border-[#e5e8eb] bg-[#fafafa] px-6 py-6">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold tracking-[0.06em] uppercase text-primary">
                  {t.cart.subtotal}
                </span>
                <span className="text-lg font-semibold tabular-nums text-primary">
                  {formatThb(subtotalThb, currency)}
                </span>
              </div>
              <p className="text-[11.5px] leading-relaxed text-[#66696e]">
                {t.cart.courierNote}
              </p>
              <div className="flex flex-col gap-2.5 pt-1">
                <Button
                  className="h-12 w-full text-[12.5px] font-semibold"
                  asChild
                >
                  <Link href="/checkout" onClick={() => setCartOpen(false)}>
                    {t.cart.proceedCheckout}
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="h-12 w-full bg-white text-[12.5px] font-semibold"
                  asChild
                >
                  <Link href="/cart" onClick={() => setCartOpen(false)}>
                    {t.cart.viewFullBag}
                  </Link>
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <p className="text-serif-medium text-primary">{t.cart.emptyTitle}</p>
            <p className="max-w-xs text-xs leading-relaxed text-[#66696e]">
              {t.cart.emptyDesc}
            </p>
            <Button
              className="mt-3 h-11 px-7 text-xs font-medium tracking-[0.08em] uppercase"
              asChild
            >
              <Link href="/collections" onClick={() => setCartOpen(false)}>
                {t.cart.exploreBtn}
              </Link>
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
