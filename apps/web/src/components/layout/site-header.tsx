'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowUpRight,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { AmbientVideoTile } from '@/components/brand/ambient-video-tile';
import { VmiLogo } from '@/components/brand/vmi-logo';
import { useAuth } from '@/features/auth/auth-context';
import { useCart } from '@/features/cart/cart-context';
import { useI18n } from '@/features/i18n/i18n-context';
import { LocaleSwitcher } from './locale-switcher';

interface MegaMenuConfig {
  key: string;
  label: string;
  href: string;
  groups: Array<{
    title: string;
    links: Array<{ label: string; href: string }>;
  }>;
  featured: {
    title: string;
    subtitle: string;
    image: string;
    href: string;
  };
  videoShowcase?: {
    links: Array<{ label: string; href: string }>;
    tiles: Array<{
      src: string;
      poster: string;
      caption: string;
      href: string;
    }>;
  };
}

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, t } = useI18n();
  const { customer } = useAuth();
  const { totalQuantity, setCartOpen, setSearchOpen } = useCart();

  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [headerHovered, setHeaderHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === '/';
  const isTransparent = isHome && !scrolled && !activeMenu && !headerHovered;

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, [pathname]);

  const megaMenus: MegaMenuConfig[] = [
    {
      key: 'collections',
      label: t.nav.collections,
      href: '/collections',
      groups: [
        {
          title: locale === 'th' ? 'สายผลิตภัณฑ์หลัก' : 'Signature Lines',
          links: [
            { label: locale === 'th' ? 'ซิกเนเจอร์ รีเสิร์ฟ (฿5,800+)' : 'Signature Reserve (฿5,800+)', href: '/collections/signature-reserve' },
            { label: locale === 'th' ? 'พลังชีวิตประจำวัน (฿3,450+)' : 'Daily Vitality (฿3,450+)', href: '/collections/daily-vitality' },
            { label: locale === 'th' ? 'ผิวพรรณกระจ่างใส (฿4,900+)' : 'Skin Radiance (฿4,900+)', href: '/collections/skin-radiance' },
            { label: locale === 'th' ? 'สูตรคลาสสิกบ่มพิเศษ (฿7,900+)' : 'Cellar Classics (฿7,900+)', href: '/collections/cellar-classics' },
          ],
        },
        {
          title: locale === 'th' ? 'ขวดยอดนิยม' : 'Iconic Bottles',
          links: [
            { label: locale === 'th' ? 'เซลลูลาร์ รีเสิร์ฟ 01' : 'Cellular Reserve No. 01', href: '/product/signature-reserve-no-01-cellular-elixir' },
            { label: locale === 'th' ? 'น็อคเทิร์น 04' : 'Nocturne Restorative No. 04', href: '/product/nocturne-chronobiology-no-04' },
            { label: locale === 'th' ? 'รังนกถ้ำทองคำ 24K' : 'Imperial Swiftlet & 24K Gold', href: '/product/imperial-gold-swiftlet-reserve' },
            { label: locale === 'th' ? 'เดย์เบรก ถั่งเช่าหิมาลัย' : 'Daybreak Cordyceps', href: '/product/daybreak-alpine-cordyceps' },
          ],
        },
        {
          title: locale === 'th' ? 'สำรวจ' : 'Browse',
          links: [
            { label: t.nav.allElixirs, href: '/collections' },
            { label: t.nav.giftSets, href: '/collections/gift-sets' },
          ],
        },
      ],
      featured: {
        title: locale === 'th' ? 'วีเอ็มไอ เซลลูลาร์ รีเสิร์ฟ 01' : 'VMI Cellular Reserve No. 01',
        subtitle: locale === 'th' ? 'ชมรายละเอียด · ฿5,800' : 'Discover · ฿5,800',
        image: '/images/bottle-master-gold.jpg',
        href: '/product/signature-reserve-no-01-cellular-elixir',
      },
    },
    {
      key: 'rituals',
      label: t.nav.rituals,
      href: '/collections',
      groups: [
        {
          title: locale === 'th' ? 'ตามช่วงเวลาดูแลสุขภาพ' : 'By Daily Ritual',
          links: [
            { label: t.tabs.cellularLongevity, href: '/collections?ritual=cellular-longevity' },
            { label: t.tabs.dailyVitality, href: '/collections?ritual=morning-vitality' },
            { label: t.tabs.skinRadiance, href: '/collections?ritual=skin-radiance' },
            { label: locale === 'th' ? 'ฟื้นฟูยามค่ำคืน' : 'Evening Restoration', href: '/collections?ritual=evening-restoration' },
          ],
        },
        {
          title: locale === 'th' ? 'ตามแหล่งวัตถุดิบ' : 'By Origin',
          links: [
            { label: locale === 'th' ? 'เทือกเขาแอลป์' : 'Alpine Reserve', href: '/collections?origin=swiss-alps' },
            { label: locale === 'th' ? 'เทือกเขาหิมาลัย' : 'Himalayan Ridge', href: '/collections?origin=himalayan-ridge' },
            { label: locale === 'th' ? 'อูจิ เกียวโต' : 'Kyoto & Uji', href: '/collections?origin=kyoto-uji' },
            { label: locale === 'th' ? 'ทะเลเหนือนอร์ดิก' : 'Nordic Marine', href: '/collections?origin=nordic-marine' },
          ],
        },
        {
          title: locale === 'th' ? 'แนะนำพิเศษ' : 'Highlights',
          links: [
            { label: t.tabs.newArrivals, href: '/collections?badge=new' },
            { label: t.tabs.bestSellers, href: '/collections?badge=best' },
          ],
        },
      ],
      featured: {
        title: locale === 'th' ? 'วีเอ็มไอ เดย์เบรก ถั่งเช่า' : 'VMI Daybreak Cordyceps',
        subtitle: locale === 'th' ? 'ชมรายละเอียด · ฿3,850' : 'Explore · ฿3,850',
        image: '/images/bottle-conquest-navy.jpg',
        href: '/product/daybreak-alpine-cordyceps',
      },
    },
    {
      key: 'gift-sets',
      label: t.nav.giftSets,
      href: '/collections/gift-sets',
      groups: [
        {
          title: locale === 'th' ? 'ชุดของขวัญระดับผู้บริหาร' : 'Ceremonial Sets',
          links: [
            { label: locale === 'th' ? 'ชุดของขวัญ 3 ขวดครบวงจร' : 'Sovereign 3-Bottle Ritual Set', href: '/product/sovereign-ritual-3-bottle-coffret' },
            { label: locale === 'th' ? 'ชุดของขวัญทั้งหมด' : 'All Gift Sets', href: '/collections/gift-sets' },
          ],
        },
        {
          title: locale === 'th' ? 'บริการพิเศษ' : 'Corporate & Bespoke',
          links: [
            { label: locale === 'th' ? 'สลักชื่อและจัดชุดองค์กร' : 'Executive Monogramming', href: '/lounges' },
          ],
        },
        {
          title: locale === 'th' ? 'ขวดสะสมพิเศษ' : 'Collector Carafes',
          links: [
            { label: locale === 'th' ? 'สูตรหมักบ่มถังโอ๊ค 90 วัน' : 'Oak-Aged Black Botanical', href: '/product/cellar-1924-aged-black-garlic' },
          ],
        },
      ],
      featured: {
        title: locale === 'th' ? 'ชุดของขวัญ 3 ขวดครบวงจร' : 'Sovereign 3-Bottle Set',
        subtitle: locale === 'th' ? 'สั่งซื้อ · ฿14,500' : 'Shop · ฿14,500',
        image: '/images/bottle-coffret-set.jpg',
        href: '/product/sovereign-ritual-3-bottle-coffret',
      },
    },
    {
      key: 'concierge',
      label: t.nav.concierge,
      href: '/lounges',
      groups: [
        {
          title: locale === 'th' ? 'บริการส่วนตัว' : 'Private Client Services',
          links: [
            { label: locale === 'th' ? 'เลานจ์ชิมเครื่องดื่มส่วนตัว' : 'Private Tasting Lounges', href: '/lounges' },
            { label: locale === 'th' ? 'นัดหมายผู้เชี่ยวชาญ' : 'Book Sommelier Consultation', href: '/lounges' },
          ],
        },
        {
          title: locale === 'th' ? 'บัญชีและการสั่งซื้อ' : 'Account & Orders',
          links: [
            { label: t.nav.accountTooltip, href: '/account' },
            { label: t.nav.bagTooltip, href: '/cart' },
          ],
        },
        {
          title: locale === 'th' ? 'การเก็บรักษา' : 'Cold-Chain Protocol',
          links: [
            { label: locale === 'th' ? 'มาตรฐานจัดส่งแช่เย็น' : '4–8°C Vault Logistics', href: '/story' },
          ],
        },
      ],
      featured: {
        title: locale === 'th' ? 'เลานจ์ เกษรอัมรินทร์' : 'Bangkok Gaysorn Lounge',
        subtitle: locale === 'th' ? 'นัดหมายเข้าชม' : 'Book a tasting',
        image: '/images/world-concierge.jpg',
        href: '/lounges',
      },
      videoShowcase: {
        links: [
          {
            label: locale === 'th' ? 'เลานจ์ชิมเครื่องดื่มส่วนตัว' : 'Private Tasting Lounges',
            href: '/lounges',
          },
          {
            label: locale === 'th' ? 'นัดหมายผู้เชี่ยวชาญ' : 'Book Sommelier Consultation',
            href: '/lounges',
          },
          {
            label: locale === 'th' ? 'มาตรฐานจัดส่งควบคุมอุณหภูมิ' : 'Cold-Chain Vault Logistics',
            href: '/story',
          },
          {
            label: locale === 'th' ? 'ใบรับรองและมาตรฐานห้องแล็บ' : 'Assay Purity & Certificates',
            href: '/story',
          },
          {
            label: t.nav.accountTooltip,
            href: '/account',
          },
          {
            label: locale === 'th' ? 'ติดต่อเรา' : 'Contact us',
            href: '/lounges',
          },
        ],
        tiles: [
          {
            src: '/videos/mega-knowhow.mp4',
            poster: '/images/world-laboratory.jpg',
            caption: locale === 'th' ? 'ศาสตร์การสกัดเย็น' : 'KNOW-HOW',
            href: '/story',
          },
          {
            src: '/videos/mega-services.mp4',
            poster: '/images/world-concierge.jpg',
            caption: locale === 'th' ? 'บริการส่วนตัว' : 'SERVICES',
            href: '/lounges',
          },
        ],
      },
    },
    {
      key: 'story',
      label: t.nav.story,
      href: '/story',
      groups: [
        {
          title: locale === 'th' ? 'เกี่ยวกับ VMI' : 'VMI Philosophy',
          links: [
            { label: locale === 'th' ? 'ศาสตร์การสกัดเย็น 4°C' : '4°C Cryo-Extraction Lab', href: '/story' },
            { label: locale === 'th' ? 'แหล่งวัตถุดิบทั่วโลก' : 'Verified Origins', href: '/story' },
            { label: locale === 'th' ? 'เลานจ์และสาขา' : 'Tasting Lounges', href: '/lounges' },
          ],
        },
        {
          title: locale === 'th' ? 'มาตรฐานคุณภาพ' : 'Assay & Purity',
          links: [
            { label: locale === 'th' ? 'ดูสินค้าทั้งหมด' : 'View Full Catalog', href: '/collections' },
          ],
        },
        {
          title: locale === 'th' ? 'คำแนะนำการดื่ม' : 'Wellness Guide',
          links: [
            { label: locale === 'th' ? 'โปรแกรมเช้า-เย็น' : '24-Hour Circadian Protocol', href: '/story' },
          ],
        },
      ],
      featured: {
        title: locale === 'th' ? 'ห้องปฏิบัติการสกัดเย็น' : 'House of Longevity',
        subtitle: locale === 'th' ? 'สำรวจเรื่องราว' : 'Enter our lab',
        image: '/images/world-laboratory.jpg',
        href: '/story',
      },
      videoShowcase: {
        links: [
          {
            label: locale === 'th' ? 'ศาสตร์การสกัดเย็น 4°C' : '4°C Cryo-Extraction Lab',
            href: '/story',
          },
          {
            label: locale === 'th' ? 'แหล่งวัตถุดิบต้นกำเนิดแท้' : 'Single-Origin Harvests',
            href: '/story',
          },
          {
            label: locale === 'th' ? 'โปรแกรมดูแลสุขภาพ 24 ชั่วโมง' : '24-Hour Circadian Protocol',
            href: '/story',
          },
          {
            label: locale === 'th' ? 'เลานจ์และบูติก' : 'Tasting Lounges',
            href: '/lounges',
          },
          {
            label: locale === 'th' ? 'ดูสูตรเครื่องดื่มทั้งหมด' : 'All Wellness Elixirs',
            href: '/collections',
          },
        ],
        tiles: [
          {
            src: '/videos/mega-knowhow.mp4',
            poster: '/images/world-laboratory.jpg',
            caption: locale === 'th' ? 'ศาสตร์การสกัดเย็น' : 'KNOW-HOW',
            href: '/story',
          },
          {
            src: '/videos/mega-services.mp4',
            poster: '/images/world-concierge.jpg',
            caption: locale === 'th' ? 'บริการส่วนตัว' : 'SERVICES',
            href: '/lounges',
          },
        ],
      },
    },
  ];

  const currentMega = megaMenus.find(m => m.key === activeMenu) ?? null;

  return (
    <>
      <div
        aria-hidden="true"
        onClick={() => setActiveMenu(null)}
        className={cn(
          'fixed inset-0 z-40 bg-[#06141e]/35 backdrop-blur-[2px] transition-opacity duration-400',
          currentMega ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      />

      <header
        onMouseEnter={() => setHeaderHovered(true)}
        onMouseLeave={() => {
          setHeaderHovered(false);
          setActiveMenu(null);
          setHoveredNav(null);
        }}
        className={cn(
          isHome ? 'fixed top-0 right-0 left-0 z-50' : 'sticky top-0 z-50',
          'transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]',
          isTransparent
            ? 'border-b border-white/15 bg-gradient-to-b from-[#06141e]/75 via-[#06141e]/35 to-transparent text-white'
            : 'border-b border-[#e5e8eb] bg-white/95 text-primary backdrop-blur-md',
        )}
      >
        {/* Tier 1 Utility Row */}
        <div
          className={cn(
            'vmi-wrapper grid grid-cols-[auto_1fr_auto] items-center gap-2 transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] md:grid-cols-[1fr_auto_1fr]',
            scrolled ? 'h-[52px]' : 'h-[62px]',
          )}
        >
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Mobile Menu Drawer Trigger + Minimalist Globe Language Switcher */}
            <div className="flex items-center gap-2 md:hidden">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Open menu"
                    className={cn(isTransparent ? 'text-white hover:bg-white/10 hover:text-white' : 'text-primary')}
                  >
                    <Menu />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[310px] bg-background p-6">
                  <SheetHeader className="p-0 pb-4 text-left">
                    <SheetTitle className="text-label-luxury text-primary">
                      VMI WELLNESS
                    </SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-5">
                    <div className="border-b border-[#00283c]/10 pb-4">
                      <LocaleSwitcher variant="light" align="left" />
                    </div>
                    <nav className="flex flex-col gap-3">
                      <Link href="/collections" className="text-label-luxury text-primary py-1" onClick={() => setMobileOpen(false)}>
                        {t.nav.allElixirs}
                      </Link>
                      <Link href="/collections/signature-reserve" className="text-sm text-foreground py-1" onClick={() => setMobileOpen(false)}>
                        {t.tabs.signatureReserve}
                      </Link>
                      <Link href="/collections/daily-vitality" className="text-sm text-foreground py-1" onClick={() => setMobileOpen(false)}>
                        {t.tabs.dailyVitality}
                      </Link>
                      <Link href="/collections/skin-radiance" className="text-sm text-foreground py-1" onClick={() => setMobileOpen(false)}>
                        {t.tabs.skinRadiance}
                      </Link>
                      <Link href="/collections/gift-sets" className="text-sm text-foreground py-1" onClick={() => setMobileOpen(false)}>
                        {t.nav.giftSets}
                      </Link>
                      <Link href="/lounges" className="text-sm text-foreground py-1" onClick={() => setMobileOpen(false)}>
                        {t.nav.concierge}
                      </Link>
                      <Link href="/story" className="text-sm text-foreground py-1" onClick={() => setMobileOpen(false)}>
                        {t.nav.story}
                      </Link>
                      <Link href="/account" className="flex items-center justify-between text-sm text-foreground py-1" onClick={() => setMobileOpen(false)}>
                        <span>{t.nav.accountTooltip}</span>
                        {customer && (
                          <span className="text-xs font-medium text-primary">
                            {`${customer.firstName} ${customer.lastName}`.trim()}
                          </span>
                        )}
                      </Link>
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>

              <LocaleSwitcher
                variant={isTransparent ? 'transparent' : 'light'}
                align="left"
              />
            </div>

            {/* Desktop Minimalist Globe Language Switcher */}
            <div className="hidden items-center md:flex">
              <LocaleSwitcher
                variant={isTransparent ? 'transparent' : 'light'}
                align="left"
              />
            </div>
          </div>

          {/* Center Bespoke VMI Botanical Emblem & Wordmark */}
          <Link href="/" className="flex items-center justify-center" aria-label="VMI Wellness Home">
            <VmiLogo
              tone={isTransparent ? 'light' : 'dark'}
              className={cn(
                'h-[38px] w-auto origin-center transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] sm:h-[42px]',
                scrolled && 'scale-[0.9]',
              )}
            />
          </Link>

          {/* Right Utility Icons */}
          <div className="flex items-center justify-end gap-0.5 sm:gap-1">
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                'rounded-full transition-transform duration-300 hover:scale-105',
                isTransparent ? 'text-white hover:bg-white/10 hover:text-white' : 'text-primary',
              )}
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="stroke-[1.55]" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className={cn(
                'hidden rounded-full transition-transform duration-300 hover:scale-105 sm:inline-flex',
                isTransparent ? 'text-white hover:bg-white/10 hover:text-white' : 'text-primary',
              )}
              asChild
            >
              <Link href="/lounges" aria-label={t.nav.boutiquesTooltip}>
                <MapPin className="stroke-[1.55]" />
              </Link>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className={cn(
                'relative rounded-full transition-transform duration-300 hover:scale-105',
                isTransparent ? 'text-white hover:bg-white/10 hover:text-white' : 'text-primary',
              )}
              asChild
            >
              <Link
                href="/account"
                aria-label={
                  customer
                    ? `${t.nav.accountTooltip} (${customer.firstName})`
                    : t.nav.accountTooltip
                }
              >
                <User className="stroke-[1.55]" />
                {customer && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute top-1.5 right-1.5 size-1.5 rounded-full',
                      isTransparent ? 'bg-white' : 'bg-primary',
                    )}
                  />
                )}
              </Link>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className={cn(
                'relative rounded-full transition-transform duration-300 hover:scale-105',
                isTransparent ? 'text-white hover:bg-white/10 hover:text-white' : 'text-primary',
              )}
              aria-label={t.nav.bagTooltip}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag className="stroke-[1.55]" />
              {totalQuantity > 0 && (
                <Badge
                  className={cn(
                    'absolute -top-0.5 -right-0.5 size-4 justify-center rounded-full p-0 text-[9.5px]',
                    isTransparent ? 'bg-white text-primary' : 'bg-primary text-white',
                  )}
                >
                  {totalQuantity}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Tier 2 Desktop Navigation */}
        <nav className="hidden h-10 justify-center md:flex" aria-label="Main navigation">
          <ul className="flex items-center gap-8">
            {megaMenus.map(item => {
              const isDimmed = hoveredNav !== null && hoveredNav !== item.key;
              return (
                <li
                  key={item.key}
                  onMouseEnter={() => {
                    setActiveMenu(item.key);
                    setHoveredNav(item.key);
                  }}
                >
                  <Link
                    href={item.href}
                    data-active={activeMenu === item.key}
                    onClick={() => setActiveMenu(null)}
                    className={cn(
                      'nav-link-luxury inline-flex h-10 items-center text-[11px] font-semibold tracking-[0.14em] uppercase transition-all duration-300',
                      isTransparent ? 'text-white' : 'text-primary',
                      isDimmed ? 'opacity-45' : 'opacity-100',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Animated Mega Menu Panel */}
        <div
          aria-hidden={!currentMega}
          className={cn(
            'absolute right-0 left-0 top-full z-50 border-y border-[#00283c]/12 text-primary shadow-[0_24px_60px_rgba(0,22,36,0.14)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]',
            currentMega?.videoShowcase ? 'bg-[#f4f4f4] pt-6 pb-12' : 'bg-white/97 py-9',
            currentMega
              ? 'pointer-events-auto translate-y-0 opacity-100'
              : 'pointer-events-none -translate-y-2 opacity-0',
          )}
        >
          {currentMega && (
            <div className="vmi-wrapper relative">
              <button
                type="button"
                aria-label={locale === 'th' ? 'ปิดเมนู' : 'Close menu'}
                onClick={() => setActiveMenu(null)}
                className="mb-3 ml-auto flex size-7 cursor-pointer items-center justify-center text-[#3a3d40] transition-colors hover:text-primary"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>

              {currentMega.videoShowcase ? (
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[290px_1fr]">
                  <ul className="flex flex-col gap-5 pt-1">
                    {currentMega.videoShowcase.links.map(link => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          onClick={() => setActiveMenu(null)}
                          className="font-serif-display block text-[23px] leading-[1.2] font-semibold text-[#141618] transition-colors hover:text-primary"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {currentMega.videoShowcase.tiles.map(tile => (
                      <AmbientVideoTile
                        key={tile.caption}
                        src={tile.src}
                        poster={tile.poster}
                        caption={tile.caption}
                        href={tile.href}
                        onNavigate={() => setActiveMenu(null)}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
                  <div className="grid grid-cols-3 gap-7">
                    {currentMega.groups.map(group => (
                      <div key={group.title} className="flex flex-col gap-3">
                        <h4 className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-primary/65">
                          {group.title}
                        </h4>
                        <ul className="flex flex-col gap-2">
                          {group.links.map(link => (
                            <li key={link.label}>
                              <Link
                                href={link.href}
                                onClick={() => setActiveMenu(null)}
                                className="group/link inline-flex items-center gap-1.5 text-[13px] text-foreground transition-colors duration-300 hover:text-primary"
                              >
                                <span className="transition-transform duration-300 group-hover/link:translate-x-1">
                                  {link.label}
                                </span>
                                <ArrowUpRight className="size-3 opacity-0 transition-all duration-300 group-hover/link:translate-x-0.5 group-hover/link:opacity-75" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <Link
                    href={currentMega.featured.href}
                    onClick={() => setActiveMenu(null)}
                    className="group grid grid-cols-[120px_1fr] items-center gap-5 border border-[#00283c]/12 bg-[#f5f6f7] p-4 transition-colors duration-500 hover:border-primary/40 hover:bg-[#eceff2]"
                  >
                    <div className="aspect-[4/5] overflow-hidden bg-background">
                      <img
                        src={currentMega.featured.image}
                        alt={currentMega.featured.title}
                        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className="text-label-luxury text-primary/65">
                        {t.nav.featuredLabel}
                      </span>
                      <p className="font-serif-display text-xl leading-tight text-primary">
                        {currentMega.featured.title}
                      </p>
                      <span className="cta-underline w-fit text-primary">
                        <span>{currentMega.featured.subtitle}</span>
                        <ArrowUpRight className="size-3" />
                      </span>
                    </div>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </header>
    </>
  );
}
