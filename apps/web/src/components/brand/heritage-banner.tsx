'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from '@/lib/gsap';
import { useI18n } from '@/features/i18n/i18n-context';

export function HeritageBanner() {
  const { t } = useI18n();
  const containerRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!container || !frame || !img) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(0% 4% 0% 4%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top 90%',
              end: 'top 35%',
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          img,
          { yPercent: -8, scale: 1.15 },
          {
            yPercent: 8,
            scale: 1.15,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          container.querySelector('.heritage-copy'),
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: container,
              start: 'top 72%',
              once: true,
            },
          },
        );
      });
    }, containerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="px-1">
      <div
        ref={frameRef}
        className="relative h-[480px] w-full overflow-hidden bg-[#112029] md:h-[58vw] md:max-h-[720px]"
      >
        <img
          ref={imgRef}
          src="/images/banner-maison.jpg"
          alt={t.heritage.title}
          className="size-full object-cover will-change-transform"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(8,18,26,0.78) 100%)',
          }}
        />

        <div className="heritage-copy absolute right-0 bottom-12 left-0 z-10 flex flex-col items-center gap-4 px-6 text-center text-white">
          <h2 className="text-serif-large tracking-[0.03em] text-white">
            {t.heritage.title}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-9">
            <Link href="/story" className="cta-underline text-white">
              {t.heritage.discover}
            </Link>
            <Link href="/collections" className="cta-underline text-white">
              {t.heritage.shopNow}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
