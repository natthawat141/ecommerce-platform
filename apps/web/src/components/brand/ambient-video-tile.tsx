'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AmbientVideoTile({
  src,
  poster,
  caption,
  href,
  onNavigate,
  className,
}: {
  src: string;
  poster: string;
  caption: string;
  href: string;
  onNavigate?: () => void;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      videoRef.current?.pause();
    }
  }, []);

  const handleToggleMute = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleTogglePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
    } else {
      el.pause();
    }
  };

  return (
    <Link href={href} onClick={onNavigate} className={cn('group flex flex-col gap-3', className)}>
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#0a1924]">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay
          loop
          muted={muted}
          playsInline
          preload="metadata"
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent"
        />

        <div className="absolute right-3 bottom-3 z-10 flex items-center gap-2 text-white">
          <button
            type="button"
            aria-label={muted ? `Unmute ${caption}` : `Mute ${caption}`}
            onClick={handleToggleMute}
            className="flex size-7 cursor-pointer items-center justify-center text-white/90 transition-opacity hover:text-white"
          >
            {muted ? <VolumeX className="size-4 stroke-[1.6]" /> : <Volume2 className="size-4 stroke-[1.6]" />}
          </button>
          <button
            type="button"
            aria-label={paused ? `Play ${caption}` : `Pause ${caption}`}
            onClick={handleTogglePlay}
            className="flex size-7 cursor-pointer items-center justify-center text-white/90 transition-opacity hover:text-white"
          >
            {paused ? <Play className="size-4 stroke-[1.6]" /> : <Pause className="size-4 stroke-[1.6]" />}
          </button>
        </div>
      </div>

      <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#141618] transition-colors group-hover:text-primary">
        {caption}
      </span>
    </Link>
  );
}