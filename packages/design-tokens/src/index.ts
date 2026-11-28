export const vmiTokens = {
  colors: {
    navyPrimary: '#00283C',
    navyDeep: '#001C2B',
    champagne: '#BFAE90',
    bronzeAccent: '#817656',
    surfacePage: '#FFFFFF',
    surfaceStudio: '#F4F4F4',
    surfaceSoft: '#F9F9F9',
    borderHairline: '#D2D2D2',
    borderSubtle: '#E7E7E7',
    textPrimary: '#252525',
    textMuted: '#6B6E70',
    textInverse: '#FFFFFF',
  },
  radii: {
    none: '0px',
  },
  motion: {
    luxuryEase: 'cubic-bezier(0.32, 0, 0.16, 1)',
    gsapLuxuryEase: 'power3.out',
  },
  currency: {
    defaultCode: 'THB' as const,
    minPriceThb: 3001,
  },
} as const;

export type VmiTokens = typeof vmiTokens;
