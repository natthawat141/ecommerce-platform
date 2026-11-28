import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  IBM_Plex_Sans_Thai,
  Noto_Serif_Thai,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';
import { StorefrontProviders } from '@/components/layout/storefront-providers';

const vmiSerif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-vmi-serif',
});

const vmiSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-vmi-sans',
});

const vmiSerifThai = Noto_Serif_Thai({
  subsets: ['thai'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-vmi-serif-thai',
});

const vmiSansThai = IBM_Plex_Sans_Thai({
  subsets: ['thai'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-vmi-sans-thai',
});

export const metadata: Metadata = {
  title: 'VMI Wellness | Luxury Cold-Extracted Longevity Elixirs',
  description:
    'VMI Wellness — Cold-extracted botanical longevity beverages and cellular wellness elixirs crafted from ฿3,450 per bottle.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${vmiSerif.variable} ${vmiSans.variable} ${vmiSerifThai.variable} ${vmiSansThai.variable} antialiased`}
    >
      <body>
        <StorefrontProviders>{children}</StorefrontProviders>
      </body>
    </html>
  );
}
