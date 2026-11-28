'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '@vmi/contracts';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { gsap } from '@/lib/gsap';
import { ProductCard } from './product-card';

export interface CarouselTab {
  id: string;
  label: string;
  products: Product[];
}

interface ProductCarouselProps {
  tabs: CarouselTab[];
}

export function ProductCarousel({ tabs }: ProductCarouselProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeTabId, setActiveTabId] = useState(tabs[0]?.id ?? '');
  const [progress, setProgress] = useState(40);

  const activeTab = tabs.find(tab => tab.id === activeTabId) ?? tabs[0];
  const products = activeTab?.products ?? [];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = section.querySelectorAll('.vmi-product-card');
        if (!cards.length) return;
        gsap.fromTo(
          cards,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 84%',
              once: true,
            },
          },
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [activeTabId]);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) {
      setProgress(100);
      return;
    }
    const ratio = el.scrollLeft / max;
    setProgress(Math.min(100, Math.max(35, 35 + ratio * 65)));
  };

  const scrollByDir = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.65, behavior: 'smooth' });
  };

  const handleTabChange = (nextId: string) => {
    setActiveTabId(nextId);
    setProgress(40);
    trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} className="w-full overflow-hidden bg-background py-14">
      <div className="mb-8 flex justify-center px-4 sm:px-6">
        <Tabs value={activeTab?.id} onValueChange={handleTabChange}>
          <TabsList
            variant="line"
            className="h-auto flex-wrap justify-center gap-x-6 gap-y-2 bg-transparent p-0 sm:gap-9"
          >
            {tabs.map(tab => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="cursor-pointer rounded-none border-0 bg-transparent px-1 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-muted-foreground shadow-none transition-colors duration-300 after:bottom-0 after:h-[1.5px] after:bg-primary hover:text-primary data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="w-full overflow-hidden">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="no-scrollbar grid snap-x snap-proximity auto-cols-[calc((100%-16px)/1.45)] grid-flow-col gap-3.5 overflow-x-auto px-[clamp(16px,4vw,64px)] md:auto-cols-[calc((100%-36px)/3.5)] xl:auto-cols-[calc((100%-48px)/5)]"
        >
          {products.map((product, idx) => (
            <div key={product.id} className="min-w-0 snap-start">
              <ProductCard product={product} priority={idx < 5} />
            </div>
          ))}
        </div>
      </div>

      <div className="vmi-wrapper mt-8 flex items-center gap-6">
        <div className="relative h-[1.5px] flex-1 overflow-hidden bg-[#d8dce0]" aria-hidden="true">
          <div
            className="h-full bg-primary transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous products"
            onClick={() => scrollByDir(-1)}
            className="flex size-9 cursor-pointer items-center justify-center border border-primary/25 text-primary transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] hover:border-primary hover:bg-primary hover:text-white"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Next products"
            onClick={() => scrollByDir(1)}
            className="flex size-9 cursor-pointer items-center justify-center border border-primary/25 text-primary transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] hover:border-primary hover:bg-primary hover:text-white"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
