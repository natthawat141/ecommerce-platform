'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Globe, Mail, MapPin, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useI18n } from '@/features/i18n/i18n-context';
import { LocaleSwitcher } from './locale-switcher';

export function SiteFooter() {
  const { locale, t } = useI18n();
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success(
      locale === 'th'
        ? `ลงทะเบียนรับข่าวสารด้วย ${email.trim()} เรียบร้อยแล้ว`
        : `Subscribed ${email.trim()} to VMI Private Releases`,
    );
    setEmail('');
    setNewsletterOpen(false);
  };

  return (
    <footer className="w-full border-t border-[#dcdcdc] bg-[#f2f2f2] text-[#252525]">
      {/* Top 5-Column Directory + Stacked CTA Column */}
      <div className="vmi-wrapper grid grid-cols-1 gap-12 py-14 lg:grid-cols-[1fr_296px]">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {/* Column 1 */}
          <div className="flex flex-col gap-3.5">
            <h5 className="text-[11.5px] font-bold tracking-[0.04em] uppercase text-[#111111]">
              {t.nav.collections}
            </h5>
            <ul className="flex flex-col gap-2.5 text-[12.5px] text-[#3a3d40]">
              <li>
                <Link href="/collections/signature-reserve" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                  {t.tabs.signatureReserve}
                </Link>
              </li>
              <li>
                <Link href="/collections/daily-vitality" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                  {t.tabs.dailyVitality}
                </Link>
              </li>
              <li>
                <Link href="/collections/skin-radiance" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                  {t.tabs.skinRadiance}
                </Link>
              </li>
              <li>
                <Link href="/collections/cellar-classics" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                  {t.tabs.cellarClassics}
                </Link>
              </li>
              <li>
                <Link href="/collections/gift-sets" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                  {t.nav.giftSets}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-7">
            <div className="flex flex-col gap-3.5">
              <h5 className="text-[11.5px] font-bold tracking-[0.04em] uppercase text-[#111111]">
                {t.nav.rituals}
              </h5>
              <ul className="flex flex-col gap-2.5 text-[12.5px] text-[#3a3d40]">
                <li>
                  <Link href="/collections?ritual=cellular-longevity" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                    {t.tabs.cellularLongevity}
                  </Link>
                </li>
                <li>
                  <Link href="/collections?ritual=morning-vitality" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                    {t.tabs.dailyVitality}
                  </Link>
                </li>
                <li>
                  <Link href="/collections" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                    {t.nav.allElixirs}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3.5">
              <h5 className="text-[11.5px] font-bold tracking-[0.04em] uppercase text-[#111111]">
                {locale === 'th' ? 'ของขวัญพิเศษ' : 'Gifting'}
              </h5>
              <ul className="flex flex-col gap-2.5 text-[12.5px] text-[#3a3d40]">
                <li>
                  <Link href="/product/sovereign-ritual-3-bottle-coffret" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                    {locale === 'th' ? 'ชุด 3 ขวดซิกเนเจอร์' : '3-Bottle Ritual Sets'}
                  </Link>
                </li>
                <li>
                  <Link href="/lounges" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                    {locale === 'th' ? 'บริการสลักชื่อองค์กร' : 'Executive Monogramming'}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-3.5">
            <h5 className="text-[11.5px] font-bold tracking-[0.04em] uppercase text-[#111111]">
              {t.nav.story}
            </h5>
            <ul className="flex flex-col gap-2.5 text-[12.5px] text-[#3a3d40]">
              <li>
                <Link href="/story" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                  {locale === 'th' ? 'ศาสตร์การสกัดเย็น 4°C' : '4°C Cryo-Extraction'}
                </Link>
              </li>
              <li>
                <Link href="/story" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                  {locale === 'th' ? 'แหล่งวัตถุดิบแท้' : 'Verified Origins'}
                </Link>
              </li>
              <li>
                <Link href="/story" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                  {locale === 'th' ? 'โปรแกรมดูแล 24 ชั่วโมง' : '24-Hour Protocol'}
                </Link>
              </li>
              <li>
                <Link href="/story" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                  {locale === 'th' ? 'มาตรฐานความบริสุทธิ์' : 'Assay Standards'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col gap-3.5">
            <h5 className="text-[11.5px] font-bold tracking-[0.04em] uppercase text-[#111111]">
              {locale === 'th' ? 'บริการลูกค้า' : 'Client Services'}
            </h5>
            <ul className="flex flex-col gap-2.5 text-[12.5px] text-[#3a3d40]">
              <li>
                <Link href="/lounges" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                  {locale === 'th' ? 'จัดส่งควบคุมความเย็น' : 'Cold-Chain Delivery'}
                </Link>
              </li>
              <li>
                <Link href="/lounges" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                  {locale === 'th' ? 'ค้นหาเลานจ์' : 'Find a Lounge'}
                </Link>
              </li>
              <li>
                <Link href="/account" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                  {t.account.orderHistory}
                </Link>
              </li>
              <li>
                <Link href="/account" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                  {t.nav.accountTooltip}
                </Link>
              </li>
              <li>
                <Link href="/cart" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                  {t.nav.bagTooltip}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5 */}
          <div className="flex flex-col gap-7">
            <div className="flex flex-col gap-3.5">
              <h5 className="text-[11.5px] font-bold tracking-[0.04em] uppercase text-[#111111]">
                {locale === 'th' ? 'สาขาและเลานจ์' : 'Lounge Locator'}
              </h5>
              <ul className="flex flex-col gap-2.5 text-[12.5px] text-[#3a3d40]">
                <li>
                  <Link href="/lounges" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                    {locale === 'th' ? 'ค้นหาจุดบริการ' : 'Find a lounge'}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3.5">
              <h5 className="text-[11.5px] font-bold tracking-[0.04em] uppercase text-[#111111]">
                {locale === 'th' ? 'สาขาหลัก' : 'More'}
              </h5>
              <ul className="flex flex-col gap-2.5 text-[12.5px] text-[#3a3d40]">
                <li>
                  <Link href="/lounges" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                    Bangkok · Gaysorn
                  </Link>
                </li>
                <li>
                  <Link href="/lounges" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                    Singapore · Marina Bay
                  </Link>
                </li>
                <li>
                  <Link href="/lounges" className="transition-colors hover:text-primary hover:underline hover:underline-offset-4">
                    Zurich · Bahnhofstrasse
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Stacked Buttons + Follow Us */}
        <div className="flex flex-col">
          <Button className="h-12 w-full text-[12.5px] font-semibold" asChild>
            <Link href="/lounges">{locale === 'th' ? 'ติดต่อเรา' : 'Contact us'}</Link>
          </Button>

          {!newsletterOpen ? (
            <Button
              type="button"
              variant="outline"
              onClick={() => setNewsletterOpen(true)}
              className="mt-2.5 h-12 w-full text-[12.5px] font-semibold"
            >
              {locale === 'th' ? 'สมัครรับข่าวสาร' : 'Subscribe to our newsletter'}
            </Button>
          ) : (
            <form onSubmit={handleSubscribe} className="mt-2.5 flex items-stretch gap-2">
              <Input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder={t.footer.newsletterPlaceholder}
                className="h-11 bg-white px-3 text-xs"
              />
              <Button type="submit" className="h-11 shrink-0 px-5 text-xs font-semibold">
                {t.footer.join}
              </Button>
            </form>
          )}

          <div className="mt-9 flex flex-col gap-3.5">
            <span className="text-[12px] font-semibold text-[#111111]">
              {locale === 'th' ? 'ติดตามเรา' : 'Follow us'}
            </span>
            <div className="flex items-center gap-5 text-[#252525]">
              {[
                { icon: Globe, label: 'VMI Story', href: '/story' },
                { icon: MessageCircle, label: 'Private Line OA', href: '/lounges' },
                { icon: Mail, label: 'Concierge Email', href: '/lounges' },
                { icon: MapPin, label: 'Tasting Lounges', href: '/lounges' },
              ].map(social => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="transition-opacity duration-300 hover:opacity-60"
                  >
                    <Icon className="size-[18px] stroke-[1.5]" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Legal + Copyright & Minimalist Globe Language Selector */}
      <div className="border-t border-[#dcdcdc] py-7">
        <div className="vmi-wrapper flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-6 text-[12px] font-semibold text-[#111111]">
              <Link href="/story" className="underline decoration-[#111111]/45 underline-offset-4 hover:decoration-[#111111]">
                {locale === 'th' ? 'มาตรฐานความบริสุทธิ์' : 'Batch Purity Charter'}
              </Link>
              <Link href="/lounges" className="underline decoration-[#111111]/45 underline-offset-4 hover:decoration-[#111111]">
                {locale === 'th' ? 'นโยบายจัดส่งควบคุมอุณหภูมิ' : 'Cold-Chain Policy'}
              </Link>
              <Link href="/story" className="underline decoration-[#111111]/45 underline-offset-4 hover:decoration-[#111111]">
                {locale === 'th' ? 'ข้อกำหนดและเงื่อนไข' : 'Legal Terms'}
              </Link>
            </div>
            <p className="text-[11.5px] text-[#5c6066]">{t.footer.copyright}</p>
          </div>

          <LocaleSwitcher variant="light" className="underline decoration-[#111111]/35 underline-offset-4" />
        </div>
      </div>

      {/* Centered Signature Motto */}
      <div className="border-t border-[#dcdcdc] py-9 text-center">
        <p
          className={cn(
            'font-serif-display text-2xl tracking-wide text-[#111111] sm:text-3xl',
            locale === 'en' && 'italic',
          )}
        >
          {t.footer.motto}
        </p>
      </div>
    </footer>
  );
}
