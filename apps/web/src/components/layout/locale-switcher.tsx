'use client';

import React from 'react';
import { Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useI18n } from '@/features/i18n/i18n-context';

interface LocaleSwitcherProps {
  variant?: 'light' | 'transparent' | 'dark';
  align?: 'left' | 'right';
  dropUp?: boolean;
  className?: string;
}

export function LocaleSwitcher({
  variant = 'light',
  className,
}: LocaleSwitcherProps) {
  const { locale, languageOverlayOpen, setLanguageOverlayOpen } = useI18n();

  const triggerTextColor =
    variant === 'transparent' || variant === 'dark'
      ? 'text-white hover:opacity-75'
      : 'text-primary hover:opacity-70';

  return (
    <button
      type="button"
      onClick={() => setLanguageOverlayOpen(true)}
      aria-label="Change language and region"
      aria-expanded={languageOverlayOpen}
      aria-haspopup="dialog"
      className={cn(
        'inline-flex h-8 cursor-pointer items-center gap-2 bg-transparent px-1 text-[11.5px] font-medium tracking-[0.12em] uppercase transition-opacity duration-300',
        triggerTextColor,
        className,
      )}
    >
      <Globe className="size-4 shrink-0 stroke-[1.45]" />
      <span>{locale === 'th' ? 'TH' : 'EN'}</span>
    </button>
  );
}
