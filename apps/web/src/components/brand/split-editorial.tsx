'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from '@/lib/gsap';

export interface SplitEditorialItem {
  title: string;
  cta: string;
  href: string;
  image: string;
  alt: string;
}

export function SplitEditorial({ items }: { items: [SplitEditorialItem, SplitEditorialItem] }) {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        container.querySelectorAll('.split-panel').forEach((panel, index) => {
          gsap.fromTo(
            panel,
            { clipPath: 'inset(6% 0% 6% 0%)', opacity: 0.7 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: 1.05,
              delay: index * 0.12,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: container,
                start: 'top 82%',
                once: true,
              },
            },
          );
        });

        container.querySelectorAll('.split-parallax-img').forEach(img => {
          gsap.fromTo(
            img,
            { yPercent: -7, scale: 1.14 },
            {
              yPercent: 7,
              scale: 1.14,
              ease: 'none',
              scrollTrigger: {
                trigger: img.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        });

        gsap.fromTo(
          container.querySelectorAll('.split-caption'),
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: container,
              start: 'top 75%',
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
    <section ref={containerRef} className="grid grid-cols-1 gap-1 px-1 md:grid-cols-2">
      {items.map(item => (
        <Link
          key={item.title}
          href={item.href}
          className="split-panel group relative block aspect-square overflow-hidden bg-[#10202b]"
        >
          <img
            src={item.image}
            alt={item.alt}
            className="split-parallax-img size-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] will-change-transform group-hover:scale-[1.18]"
          />
          <div
            className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-90"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(8,18,26,0.78) 100%)',
            }}
          />

          {/* Inner Architectural White Frame Reveal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-5 border border-white/0 transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:border-white/50"
          />

          <div className="split-caption absolute right-0 bottom-10 left-0 z-10 flex flex-col items-center gap-3 px-6 text-center text-white">
            <h2 className="text-serif-medium text-white">{item.title}</h2>
            <span className="cta-underline text-white">{item.cta}</span>
          </div>
        </Link>
      ))}
    </section>
  );
}
