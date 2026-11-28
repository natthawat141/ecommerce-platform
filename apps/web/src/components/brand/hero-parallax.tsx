'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { gsap } from '@/lib/gsap';
import { useI18n } from '@/features/i18n/i18n-context';

export function HeroParallax() {
  const { locale, t } = useI18n();
  const containerRef = useRef<HTMLElement | null>(null);
  const bgParallaxRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);

  const active = t.hero.slides[0];

  useEffect(() => {
    const container = containerRef.current;
    const bgLayer = bgParallaxRef.current;
    const content = contentRef.current;
    if (!container || !bgLayer || !content) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      videoRef.current?.pause();
    }

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          content.querySelectorAll('.hero-line-inner'),
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.1,
            ease: 'power4.out',
            clearProps: 'transform',
          },
        );

        gsap.fromTo(
          bgLayer,
          { yPercent: 0, scale: 1.0 },
          {
            yPercent: 14,
            scale: 1.07,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          },
        );

        gsap.to(content, {
          y: -40,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'center top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, containerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleTogglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
    } else {
      el.pause();
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative h-[94vh] min-h-[640px] max-h-[960px] w-full overflow-hidden bg-[#08151f]"
    >
      {/* Calm Full-Bleed Ambient Film with Gentle Depth Parallax */}
      <div
        ref={bgParallaxRef}
        className="absolute inset-0 size-full will-change-transform"
      >
        <video
          ref={videoRef}
          src="/videos/hero-boutique.mp4"
          poster="/images/hero-boutique.jpg"
          autoPlay
          loop
          muted={muted}
          playsInline
          preload="auto"
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          aria-label={active.title}
          className="size-full object-cover object-center"
        />
      </div>

      {/* Subtle Editorial Vignette Scrim */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(6,16,24,0.34) 0%, rgba(6,16,24,0.12) 45%, rgba(6,16,24,0.72) 100%)',
        }}
      />

      {/* Centered Lower-Third Masked Typography + Pure Calm Text Links */}
      <div
        ref={contentRef}
        className="relative z-10 flex h-full flex-col items-center justify-end px-6 pt-28 pb-14 text-center text-white sm:pb-16"
      >
        <div className="mb-2.5 overflow-hidden">
          <span className="hero-line-inner text-label-luxury block text-white/80">
            {active.eyebrow}
          </span>
        </div>

        <div className="mb-3.5 overflow-hidden">
          <h1 className="hero-line-inner text-serif-large max-w-3xl text-white">
            {active.title}
          </h1>
        </div>

        <div className="mb-8 overflow-hidden">
          <p className="hero-line-inner max-w-xl text-[13.5px] leading-relaxed text-white/90 sm:text-[14.5px]">
            {active.description}
          </p>
        </div>

        <div className="hero-line-inner flex flex-wrap items-center justify-center gap-9">
          <Link
            href="/collections/signature-reserve"
            className="cta-underline text-white"
          >
            {active.ctaPrimary}
          </Link>

          <Link
            href="/collections/gift-sets"
            className="cta-underline text-white"
          >
            {active.ctaSecondary}
          </Link>
        </div>
      </div>

      {/* Minimalist Bottom-Right Ambient Video Controls */}
      <div className="absolute right-6 bottom-6 z-20 flex items-center gap-2.5 text-white">
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={
            muted
              ? locale === 'th'
                ? 'เปิดเสียงวิดีโอหน้าหลัก'
                : 'Unmute hero video'
              : locale === 'th'
                ? 'ปิดเสียงวิดีโอหน้าหลัก'
                : 'Mute hero video'
          }
          className="flex size-8 cursor-pointer items-center justify-center text-white/80 transition-colors hover:text-white"
        >
          {muted ? <VolumeX className="size-4 stroke-[1.6]" /> : <Volume2 className="size-4 stroke-[1.6]" />}
        </button>
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={
            paused
              ? locale === 'th'
                ? 'เล่นวิดีโอหน้าหลัก'
                : 'Play hero video'
              : locale === 'th'
                ? 'หยุดวิดีโอหน้าหลักชั่วคราว'
                : 'Pause hero video'
          }
          className="flex size-8 cursor-pointer items-center justify-center text-white/80 transition-colors hover:text-white"
        >
          {paused ? <Play className="size-4 stroke-[1.6]" /> : <Pause className="size-4 stroke-[1.6]" />}
        </button>
      </div>
    </section>
  );
}