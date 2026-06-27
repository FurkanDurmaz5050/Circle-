// Raw color values mirrored from the web @theme tokens, for use in JS
// contexts where NativeWind classes don't reach (SVG, gradients, shadows).
export const palette = {
  void: '#08051f',
  midnight: '#0e0b2e',
  indigoDeep: '#1a1240',
  indigoGlow: '#261a52',
  gold: '#d4af37',
  goldBright: '#e8b547',
  goldSoft: '#b8923a',
  cyanEther: '#7fb3d5',
  cyanBright: '#5bc0eb',
  violet: '#9b59b6',
  violetDeep: '#6b3f8c',
  mysticPurple: '#4a2c6d',
  star: '#f8f9fa',
  starDim: '#c8cde0',
  starFaint: '#6b7299',
} as const;

// Gold glow shadow preset (approximates the web `glow-gold` box-shadow).
export const goldGlow = {
  shadowColor: palette.gold,
  shadowOpacity: 0.35,
  shadowRadius: 24,
  shadowOffset: { width: 0, height: 0 },
  elevation: 8,
} as const;

export const cyanGlow = {
  shadowColor: palette.cyanBright,
  shadowOpacity: 0.3,
  shadowRadius: 28,
  shadowOffset: { width: 0, height: 0 },
  elevation: 8,
} as const;

export const violetGlow = {
  shadowColor: palette.violet,
  shadowOpacity: 0.3,
  shadowRadius: 28,
  shadowOffset: { width: 0, height: 0 },
  elevation: 8,
} as const;
