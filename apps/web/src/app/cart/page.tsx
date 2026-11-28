'use client';

import React from 'react';
import Link from 'next/link';
import { Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { PRODUCTS, formatThb } from '@/features/catalog/catalog-data';
import { useCart } from '@/features/cart/cart-context';
import { useI18n } from '@/features/i18n/i18n-context';

export default function CartPage() {
  const { locale, t, pick } = useI18n();
  const { items, totalQuantity, subtotalThb, currency, updateQuantity, removeItem } = useCart();

  const curatedEmpty = PRODUCTS.slice(0, 3);

  return (
    <section className="min-h-[calc(100vh-110px)] bg-[#f7f7f7] py-12 pb-24">
      <div className="vmi-wrapper">
        {/* Step Progress Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#e2e5e8] pb-5">
          <div>
            <span className="text-label-luxury text-primary/65">VMI WELLNESS</span>
            <h1 className="text-serif-large mt-1.5 text-primary">{t.cart.title}</h1>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.12em] uppercase">
            <span className="text-primary underline underline-offset-4">
              01 · {locale === 'th' ? 'ถุงสินค้า' : 'Bag'}
            </span>
            <span className="text-primary/35">/</span>
            <span className="text-primary/45">
              02 · {locale === 'th' ? 'จัดส่งและชำระเงิน' : 'Checkout'}
            </span>
            <span className="text-primary/35">/</span>
            <span className="text-primary/45">
              03 · {locale === 'th' ? 'ยืนยัน' : 'Confirmed'}
            </span>
          </div>
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.45fr_0.75fr]">
            <div className="border border-[#e2e5e8] bg-white px-7 py-2">
              {items.map(item => (
                <div
                  key={item.variantId}
                  className="grid grid-cols-[96px_1fr_auto] gap-5 border-b border-[#eeeeee] py-6 last:border-b-0 sm:grid-cols-[112px_1fr_auto]"
                >
                  <Link href={`/product/${item.slug}`} className="aspect-[4/5] overflow-hidden bg-[#f4f4f4]">
                    <img src={item.image} alt={pick(item.name)} className="size-full object-cover" />
                  </Link>

                  <div className="flex flex-col gap-1.5">
                    <Link href={`/product/${item.slug}`} className="text-xs font-bold tracking-[0.08em] uppercase text-primary hover:underline">
                      {pick(item.name)}
                    </Link>
                    <p className="text-xs text-[#5c6066]">
                      {pick(item.volumeLabel)} · SKU {item.sku}
                    </p>
                    <p className="text-xs text-[#5c6066]">
                      {t.cart.unitPrice}: {formatThb(item.unitPriceThb, currency)}
                    </p>

                    <div className="mt-3 flex items-center gap-4">
                      <div className="inline-flex items-center border border-[#d6d6d6]">
                        <button
                          type="button"
                          className="flex size-8 cursor-pointer items-center justify-center hover:bg-muted"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="min-w-8 text-center text-xs font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          className="flex size-8 cursor-pointer items-center justify-center hover:bg-muted"
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        className="cursor-pointer text-xs text-[#5c6066] underline underline-offset-4 hover:text-primary"
                      >
                        {t.cart.remove}
                      </button>
                    </div>
                  </div>

                  <div className="text-sm font-semibold tabular-nums text-primary">
                    {formatThb(item.unitPriceThb * item.quantity, currency)}
                  </div>
                </div>
              ))}
            </div>

            <aside className="flex flex-col gap-4 border border-[#e2e5e8] bg-white p-7 lg:sticky lg:top-28">
              <h2 className="text-label-luxury text-primary">{t.cart.subtotal}</h2>
              <div className="flex justify-between text-[13px]">
                <span className="text-[#5c6066]">
                  {locale === 'th'
                    ? `${totalQuantity} ขวด`
                    : `${totalQuantity} ${totalQuantity === 1 ? 'bottle' : 'bottles'}`}
                </span>
                <span className="tabular-nums text-primary">{formatThb(subtotalThb, currency)}</span>
              </div>
              <div className="flex justify-between text-[13px]">
                <span className="text-[#5c6066]">
                  {locale === 'th' ? 'การจัดส่งควบคุมความเย็น' : 'Chilled Courier'}
                </span>
                <span className="text-primary">
                  {locale === 'th' ? 'ฟรี (จัดส่งแช่เย็น)' : 'Complimentary'}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between text-base font-bold text-primary">
                <span>{t.cart.subtotal}</span>
                <span className="tabular-nums">{formatThb(subtotalThb, currency)}</span>
              </div>

              <Button className="mt-2 h-12 w-full text-[12.5px] font-semibold" asChild>
                <Link href="/checkout">{t.cart.proceedCheckout}</Link>
              </Button>
              <Button variant="outline" className="h-12 w-full bg-background text-[12.5px] font-semibold" asChild>
                <Link href="/collections">{t.cart.continueShopping}</Link>
              </Button>
            </aside>
          </div>
        ) : (
          <div className="flex flex-col gap-12">
            <div className="flex flex-col items-center gap-4 border border-[#e2e5e8] bg-white py-14 text-center">
              <p className="text-serif-medium text-primary">{t.cart.emptyTitle}</p>
              <p className="max-w-sm text-sm text-[#5c6066]">{t.cart.emptyDesc}</p>
              <Button className="mt-2 h-11 px-7 text-[11px] font-medium tracking-[0.14em] uppercase" asChild>
                <Link href="/collections">{t.cart.exploreBtn}</Link>
              </Button>
            </div>

            <div className="flex flex-col gap-5">
              <h2 className="text-label-luxury text-primary/70">
                {locale === 'th' ? 'สูตรซิกเนเจอร์แนะนำ' : 'Recommended Signature Bottles'}
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {curatedEmpty.map(p => (
                  <Link
                    key={p.id}
                    href={`/product/${p.slug}`}
                    className="group flex items-center gap-4 border border-[#e2e5e8] bg-white p-4 transition-colors hover:border-primary"
                  >
                    <div className="size-20 shrink-0 overflow-hidden bg-[#f4f4f4]">
                      <img src={p.featuredImage} alt={pick(p.name)} className="size-full object-cover" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] font-bold tracking-[0.06em] uppercase text-primary">
                        {pick(p.name)}
                      </span>
                      <span className="text-xs text-[#5c6066]">
                        {formatThb(p.variants[0]?.priceThb ?? 0, currency)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
