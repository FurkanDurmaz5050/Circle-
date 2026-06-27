import { File, Paths } from 'expo-file-system';

const SAMPLE_RATE = 44100;
const AMP = 0.22;

function writeStr(view: DataView, offset: number, str: string) {
  for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
}

// Build a seamless-looping 16-bit PCM mono WAV of a pure sine at `freq` Hz.
// Length is snapped to a whole number of cycles so the loop has no click.
function makeWav(freq: number): Uint8Array {
  const cycles = Math.max(1, Math.round(freq * 0.5));
  const n = Math.round((SAMPLE_RATE * cycles) / freq);
  const dataSize = n * 2;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  writeStr(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(view, 8, 'WAVE');
  writeStr(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * 2, true); // byte rate
  view.setUint16(32, 2, true); // block align
  view.setUint16(34, 16, true); // bits per sample
  writeStr(view, 36, 'data');
  view.setUint32(40, dataSize, true);

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    // fundamental + soft octave for a warmer tone
    const s = (Math.sin(2 * Math.PI * freq * t) + 0.15 * Math.sin(4 * Math.PI * freq * t)) * AMP;
    const clamped = Math.max(-1, Math.min(1, s));
    view.setInt16(44 + i * 2, clamped * 32767, true);
  }
  return new Uint8Array(buffer);
}

/** Parses "528 Hz" → 528. Falls back to 528. */
export function parseFreq(label: string): number {
  const m = /([0-9]+(?:\.[0-9]+)?)/.exec(label);
  const v = m ? Number(m[1]) : 528;
  return v > 0 ? v : 528;
}

const cache = new Map<number, string>();

/** Returns a cached file:// uri for a looping tone at `freq` Hz, generating it once. */
export function toneUri(freq: number): string {
  const cached = cache.get(freq);
  if (cached) return cached;
  const file = new File(Paths.cache, `tone-${freq}.wav`);
  if (!file.exists) {
    file.create();
    file.write(makeWav(freq));
  }
  cache.set(freq, file.uri);
  return file.uri;
}
