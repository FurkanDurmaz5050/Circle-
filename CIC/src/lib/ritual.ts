// Ritual times in universal terms: 10:00, 15:00, 21:00 (local for the mock)
export const RITUAL_HOURS = [10, 15, 21];

export function nextRitual(now = new Date()) {
  const candidates = RITUAL_HOURS.map((h) => {
    const d = new Date(now);
    d.setHours(h, 0, 0, 0);
    if (d.getTime() <= now.getTime()) d.setDate(d.getDate() + 1);
    return { hour: h, date: d };
  });
  candidates.sort((a, b) => a.date.getTime() - b.date.getTime());
  return candidates[0];
}

export function msToParts(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return {
    h: String(h).padStart(2, '0'),
    m: String(m).padStart(2, '0'),
    s: String(s).padStart(2, '0'),
  };
}

export function greeting(now = new Date()) {
  const h = now.getHours();
  if (h < 6) return 'İYİ GECELER';
  if (h < 12) return 'GÜNAYDIN';
  if (h < 18) return 'TÜNAYDIN';
  return 'İYİ AKŞAMLAR';
}

export const CITIES = [
  'İstanbul',
  'Ankara',
  'İzmir',
  'Bursa',
  'Antalya',
  'Berlin',
  'Londra',
  'Paris',
  'New York',
  'Tokyo',
  'Kahire',
  'Dubai',
  'Sidney',
  'Toronto',
  'Amsterdam',
  'Roma',
  'Madrid',
  'Stockholm',
  'Bakü',
  'Saraybosna',
];
