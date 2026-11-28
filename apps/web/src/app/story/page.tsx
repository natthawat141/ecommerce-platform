'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PRODUCTS, formatThb } from '@/features/catalog/catalog-data';
import { useCart } from '@/features/cart/cart-context';
import { useI18n } from '@/features/i18n/i18n-context';
import { gsap } from '@/lib/gsap';

export default function StoryPage() {
  const { locale, t, pick } = useI18n();
  const { currency } = useCart();
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        el.querySelectorAll('.story-reveal-frame').forEach(frame => {
          gsap.fromTo(
            frame,
            { clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.7 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: 0.95,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: frame,
                start: 'top 82%',
                once: true,
              },
            },
          );
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const metrics = [
    {
      value: '4°C',
      label: locale === 'th' ? 'อุณหภูมิสกัดเย็นบริสุทธิ์' : 'Cryo-Percolation Temp',
    },
    {
      value: '72h',
      label: locale === 'th' ? 'ระยะเวลาสกัดระดับไมครอน' : 'Sub-Zero Infusion Cycle',
    },
    {
      value: '0%',
      label: locale === 'th' ? 'ไม่ผ่านพาสเจอร์ไรส์ความร้อน' : 'Thermal Pasteurization',
    },
    {
      value: '4–8°C',
      label: locale === 'th' ? 'คลังควบคุมความเย็นกรุงเทพฯ' : 'Bangkok Vault Cold Chain',
    },
  ];

  const chapters = [
    {
      index: '01',
      eyebrow: locale === 'th' ? 'แหล่งวัตถุดิบต้นกำเนิดแท้' : 'SINGLE-ORIGIN BOTANICAL HARVESTS',
      title:
        locale === 'th'
          ? 'คัดสรรสารออกฤทธิ์จากแหล่งธรรมชาติที่ตรวจสอบได้'
          : 'Traceable Alpine & Asian Harvests at Peak Bio-Availability',
      body:
        locale === 'th'
          ? 'เราคัดเลือกโสมป่าอายุ 12 ปี ถั่งเช่าหิมาลัย ใบชาเทนฉะอูจิ และแอสตาแซนธินจากแหล่งบริสุทธิ์ ทุกล็อตผ่านการตรวจความเข้มข้นสารสำคัญก่อนเข้าสู่กระบวนการสกัดเย็น'
          : 'Every bottle begins with traceable single-origin botanicals harvested at peak polyphenol density — from wild mountain Panax root and high-altitude Himalayan cordyceps to Uji tencha and Nordic marine peptides.',
      image: '/images/feature-spirit.jpg',
      reverse: false,
    },
    {
      index: '02',
      eyebrow: locale === 'th' ? 'วิศวกรรมการสกัดเย็น 4°C' : 'ULTRASONIC CRYO-EXTRACTION',
      title:
        locale === 'th'
          ? 'รักษารูปโครงสร้างโมเลกุลโดยไม่ใช้ความร้อน'
          : '72-Hour Cold Percolation Preserving Fragile Cellular Co-Factors',
      body:
        locale === 'th'
          ? 'แทนที่การต้มหรือพาสเจอร์ไรส์ด้วยความร้อนที่ทำลายเอนไซม์ธรรมชาติ ห้องปฏิบัติการของ VMI ใช้คลื่นอัลตราโซนิกสกัดสารสำคัญในสภาพสุญญากาศที่ 4°C เพื่อให้ร่างกายดูดซึมได้เต็มประสิทธิภาพ'
          : 'Conventional thermal processing degrades delicate adaptogens and amino-acid chains. VMI laboratories extract bio-active compounds under chilled vacuum resonance at 4°C without refined sugars or synthetic stabilizers.',
      image: '/images/world-laboratory.jpg',
      reverse: true,
    },
    {
      index: '03',
      eyebrow: locale === 'th' ? 'ความบริสุทธิ์และมาตรฐานล็อตผลิต' : 'ASSAY PURITY & NUMBERED BOTTLES',
      title:
        locale === 'th'
          ? 'บรรจุขวดป้องกันแสงพร้อมการจัดส่งควบคุมอุณหภูมิ'
          : 'UV-Shielded Crystal Carafes Dispatched Straight From Cold Storage',
      body:
        locale === 'th'
          ? 'ทุกขวดมีราคาจำหน่ายมากกว่า ฿3,450 เพื่อสะท้อนปริมาณสารออกฤทธิ์เข้มข้นต่อหนึ่งหน่วยบริโภค และบรรจุในกล่องเก็บความเย็นควบคุมอุณหภูมิ 4–8°C ตลอดการขนส่งถึงมือคุณ'
          : 'Priced from ฿3,450 per bottle in reflection of concentrated active yields and zero dilution, each numbered release rests inside our Bangkok cold vault until white-glove chilled dispatch.',
      image: '/images/feature-master.jpg',
      reverse: false,
    },
  ];

  const protocolSlugs = [
    {
      time: '07:00',
      slot: locale === 'th' ? 'เช้า · เติมพลังชีวิต' : 'Morning · Vitality',
      slug: 'daybreak-alpine-cordyceps',
    },
    {
      time: '14:00',
      slot: locale === 'th' ? 'บ่าย · ฟื้นบำรุงผิวและเซลล์' : 'Afternoon · Radiance',
      slug: 'pearl-damask-rose-astaxanthin',
    },
    {
      time: '21:30',
      slot: locale === 'th' ? 'ค่ำ · พักฟื้นระดับเซลล์' : 'Evening · Restoration',
      slug: 'nocturne-chronobiology-no-04',
    },
  ];

  return (
    <div ref={rootRef} className="flex flex-col bg-background">
      {/* Cinematic Lab Hero */}
      <section className="relative h-[56vh] min-h-[420px] overflow-hidden bg-[#0a1924]">
        <img
          src="/images/world-laboratory.jpg"
          alt="VMI Cryo-Extraction Laboratory"
          className="vmi-ken-burns absolute inset-0 size-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(0,20,32,0.28) 0%, rgba(0,20,32,0.82) 100%)',
          }}
        />
        <div className="vmi-wrapper relative z-10 flex h-full flex-col justify-end pb-12 text-white">
          <span className="text-label-luxury mb-2 text-white/80">{t.reveal.eyebrow}</span>
          <h1 className="text-serif-large max-w-2xl text-white">{t.heritage.title}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85">
            {t.reveal.lead}
          </p>
        </div>
      </section>

      {/* 4-Column Craft Metrics Strip */}
      <section className="border-b border-[#e5e8eb] bg-[#f7f7f7] py-10">
        <div className="vmi-wrapper grid grid-cols-2 gap-8 md:grid-cols-4 md:divide-x md:divide-[#dcdcdc]">
          {metrics.map(m => (
            <div key={m.value} className="flex flex-col gap-1 md:pl-8 md:first:pl-0">
              <span className="font-serif-display text-4xl text-primary sm:text-5xl">
                {m.value}
              </span>
              <span className="text-xs tracking-[0.04em] text-[#5c6066]">{m.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Alternating Editorial Chapters */}
      <section className="vmi-wrapper flex flex-col gap-20 py-20">
        {chapters.map(ch => (
          <div
            key={ch.index}
            className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16"
          >
            <div className={ch.reverse ? 'lg:order-2' : ''}>
              <div className="story-reveal-frame aspect-[4/3] overflow-hidden bg-[#eeeeee]">
                <img
                  src={ch.image}
                  alt={ch.title}
                  className="size-full object-cover"
                />
              </div>
            </div>

            <div className={ch.reverse ? 'flex flex-col gap-4 lg:order-1' : 'flex flex-col gap-4'}>
              <span className="text-label-luxury text-primary/60">
                {ch.index} · {ch.eyebrow}
              </span>
              <h2 className="text-serif-medium text-primary">{ch.title}</h2>
              <p className="max-w-lg text-[14px] leading-relaxed text-[#4f5358]">
                {ch.body}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* 24-Hour Circadian Protocol Tied to Live Catalog SKUs */}
      <section className="border-t border-[#e5e8eb] bg-[#f7f7f7] py-20">
        <div className="vmi-wrapper flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="text-label-luxury text-primary/60">
                {locale === 'th' ? 'โปรแกรมดูแลต่อเนื่อง 24 ชั่วโมง' : '24-HOUR CIRCADIAN PROTOCOL'}
              </span>
              <h2 className="text-serif-medium text-primary">
                {locale === 'th' ? 'สูตรบำรุงตามจังหวะร่างกาย' : 'Precision Formulations Across Your Day'}
              </h2>
            </div>

            <Button
              variant="outline"
              className="h-12 bg-white px-8 text-[12.5px] font-semibold"
              asChild
            >
              <Link href="/collections">{t.nav.allElixirs}</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {protocolSlugs.map(slot => {
              const prod = PRODUCTS.find(p => p.slug === slot.slug);
              if (!prod) return null;
              return (
                <Link
                  key={slot.slug}
                  href={`/product/${prod.slug}`}
                  className="group flex flex-col justify-between border border-[#e2e5e8] bg-white p-7 transition-colors duration-300 hover:border-primary"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between border-b border-[#eeeeee] pb-3">
                      <span className="font-serif-display text-2xl text-primary">
                        {slot.time}
                      </span>
                      <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-primary/65">
                        {slot.slot}
                      </span>
                    </div>

                    <div className="aspect-[4/3] overflow-hidden bg-[#f4f4f4]">
                      <img
                        src={prod.featuredImage}
                        alt={pick(prod.name)}
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <h3 className="text-xs font-bold tracking-[0.08em] uppercase text-primary">
                        {pick(prod.name)}
                      </h3>
                      <p className="line-clamp-2 text-xs text-[#5c6066]">
                        {pick(prod.subtitle)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#eeeeee] pt-4 text-xs font-medium text-primary">
                    <span className="tabular-nums">
                      {formatThb(prod.variants[0]?.priceThb ?? 0, currency)}
                    </span>
                    <span className="cta-underline text-primary">
                      {t.product.shopNow}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
