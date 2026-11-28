'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { gsap } from '@/lib/gsap';
import { useI18n } from '@/features/i18n/i18n-context';

export function WorldGrid() {
  const { t } = useI18n();
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          container.querySelectorAll('.world-card-frame'),
          { clipPath: 'inset(10% 0% 0% 0%)', y: 24, opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: container,
              start: 'top 80%',
              once: true,
            },
          },
        );

        const middleCard = container.querySelector('.world-card-middle');
        if (middleCard) {
          gsap.fromTo(
            middleCard,
            { y: 18 },
            {
              y: -18,
              ease: 'none',
              scrollTrigger: {
                trigger: container,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }
      });
    }, containerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="bg-background py-24">
      <div className="vmi-wrapper">
        <h2 className="text-serif-medium mb-12 text-center text-primary">
          {t.world.heading}
        </h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-5">
          {t.world.items.map((item, idx) => (
            <Link
              key={item.title}
              href={item.href}
              className={cn(
                'group flex flex-col items-center text-center',
                idx === 1 && 'world-card-middle md:mt-8',
              )}
            >
              <div className="world-card-frame relative aspect-[3/4] w-full overflow-hidden bg-muted">
                <img
                  src={item.image}
                  alt={item.title}
                  className="size-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.05]"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-4 left-4 border border-white/25 bg-[#00283c]/80 px-2.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-white backdrop-blur-sm"
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-5 mb-2 text-[11.5px] font-bold tracking-[0.15em] uppercase text-primary transition-colors duration-300 group-hover:text-primary/70">
                {item.title}
              </h3>
              <span className="cta-underline text-primary">{item.cta}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
