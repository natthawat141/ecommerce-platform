'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { gsap } from '@/lib/gsap';
import { useI18n } from '@/features/i18n/i18n-context';

export function ProductRevealShowcase() {
  const { t } = useI18n();
  const containerRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const bottleRef = useRef<HTMLImageElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const frame = frameRef.current;
    const bottle = bottleRef.current;
    const bar = progressBarRef.current;
    if (!container || !frame || !bottle || !bar) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(12% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top 85%',
              end: 'top 35%',
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          bottle,
          { yPercent: 10, scale: 0.96 },
          {
            yPercent: -6,
            scale: 1.05,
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
          bar,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: 'top center',
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top 65%',
              end: 'bottom 75%',
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          container.querySelectorAll('.reveal-milestone'),
          { x: 24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.16,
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
    <section ref={containerRef} className="bg-[#f4f5f6] py-20">
      <div className="vmi-wrapper grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div
          ref={frameRef}
          className="relative aspect-square overflow-hidden bg-[#eaedf0]"
        >
          <img
            ref={bottleRef}
            src="/images/feature-master.jpg"
            alt="VMI Precision Cryo-Extracted Crystal Carafe"
            className="size-full object-cover will-change-transform"
          />

          <div className="absolute bottom-5 left-5 border border-white/25 bg-[#00283c]/88 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] uppercase text-white backdrop-blur-md">
            4°C · 72H CRYO-EXTRACTION
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="text-label-luxury text-primary/65">{t.reveal.eyebrow}</span>
            <h2 className="text-serif-large text-primary">{t.reveal.title}</h2>
            <p className="max-w-lg text-[14px] leading-relaxed text-foreground">
              {t.reveal.lead}
            </p>
          </div>

          <div className="relative flex flex-col gap-7 pl-6">
            <div className="absolute top-1 bottom-1 left-0 w-px bg-[#d2d7dc]" aria-hidden="true" />
            <div
              ref={progressBarRef}
              className="absolute top-1 bottom-1 left-0 w-[2px] bg-primary"
              aria-hidden="true"
            />

            {t.reveal.milestones.map(m => (
              <div key={m.step} className="reveal-milestone flex flex-col gap-1.5">
                <h3 className="text-[11.5px] font-bold tracking-[0.12em] uppercase text-primary">
                  {m.step}
                </h3>
                <p className="text-[13px] leading-relaxed text-muted-foreground">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Button
              variant="outline"
              className="h-12 px-8 text-[12.5px] font-semibold"
              asChild
            >
              <Link href="/story">{t.reveal.cta}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
