// Ribbon colors — nature / emotion tones in the Anatolian wish-tree tradition
// (greens dominant), assigned by a deterministic seed so the same ribbon shows
// the same color on every visit.
export const RIBBON_PALETTE = [
  '#2D5F4A',
  '#8FBC8F',
  '#5A8A6B',
  '#E8D4A0',
  '#D4AF37',
  '#B8743A',
  '#F5F1E8',
  '#C0C0C0',
  '#1E3A8A',
  '#6B7FB8',
  '#6B3F8C',
  '#C8A2C8',
  '#C9A9A9',
] as const;

export function ribbonColor(index: number): string {
  return RIBBON_PALETTE[(index * 7) % RIBBON_PALETTE.length];
}

export function ribbonLength(index: number): number {
  return 35 + ((index * 13) % 21);
}

// HEX → HSL → lighten → HEX. No external library.
export function lightenColor(hex: string, amount: number): string {
  const m = hex.replace('#', '');
  const full = m.length === 3 ? m.split('').map((c) => c + c).join('') : m;
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
    }
    h /= 6;
  }

  const nl = Math.min(1, l + amount);
  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  let nr: number;
  let ng: number;
  let nb: number;
  if (s === 0) {
    nr = ng = nb = nl;
  } else {
    const q = nl < 0.5 ? nl * (1 + s) : nl + s - nl * s;
    const p = 2 * nl - q;
    nr = hue2rgb(p, q, h + 1 / 3);
    ng = hue2rgb(p, q, h);
    nb = hue2rgb(p, q, h - 1 / 3);
  }

  const toHex = (v: number) => Math.round(v * 255).toString(16).padStart(2, '0');
  return `#${toHex(nr)}${toHex(ng)}${toHex(nb)}`;
}
