export type Wish = {
  id: string;
  text: string;
  city: string;
  amens: number;
  fresh?: boolean;
};

// Anonymized collective wishes for the tree. Kept gentle and universal.
export const WISHES: Wish[] = [
  { id: 'w1', text: 'Annemin sağlığı için. Yeniden gülebilsin.', city: 'İstanbul', amens: 1204 },
  { id: 'w2', text: 'Kalbimdeki ağırlığın hafiflemesi için.', city: 'Berlin', amens: 842 },
  { id: 'w3', text: 'Savaşların durması, çocukların güvende olması.', city: 'Saraybosna', amens: 3897 },
  { id: 'w4', text: 'Kendimi affedebilmek için.', city: 'Paris', amens: 615 },
  { id: 'w5', text: 'Yeni bir başlangıç. Cesaret istiyorum.', city: 'İzmir', amens: 988 },
  { id: 'w6', text: 'Babamla aramdaki sessizliğin bitmesi için.', city: 'Ankara', amens: 437 },
  { id: 'w7', text: 'Şükür. Sadece şükür. Yeterince varım.', city: 'Tokyo', amens: 1521 },
  { id: 'w8', text: 'Sevdiğim insanın huzur bulması için.', city: 'Londra', amens: 729 },
  { id: 'w9', text: 'İçimdeki korkunun yerini sevginin alması için.', city: 'New York', amens: 1102 },
  { id: 'w10', text: 'Dünyanın iyileşmesi. Hepimiz biriz.', city: 'Amsterdam', amens: 2643 },
  { id: 'w11', text: 'Bir yuva. Ait olabileceğim bir yer.', city: 'Bakü', amens: 356, fresh: true },
  { id: 'w12', text: 'Hastalığımın geçmesi için. İnanıyorum.', city: 'Roma', amens: 1893, fresh: true },
  { id: 'w13', text: 'Çocuğumun mutlu bir hayatı olsun.', city: 'Dubai', amens: 1245, fresh: true },
  { id: 'w14', text: 'Geçmişi bırakıp şimdiye dönebilmek için.', city: 'Stockholm', amens: 478 },
  { id: 'w15', text: 'Sevgiyle, korkmadan sevebilmek için.', city: 'Madrid', amens: 690 },
];

export type LightType = 'Niyetin Niyetimdir' | 'Kalbim Seninle';

export type ReceivedLight = {
  id: string;
  fromCity: string;
  fromName?: string;
  type: LightType;
  ago: string;
};

export const RECEIVED: ReceivedLight[] = [
  { id: 'r1', fromCity: 'Berlin', fromName: 'Ayşe', type: 'Niyetin Niyetimdir', ago: '12 dk önce' },
  { id: 'r2', fromCity: 'Toronto', type: 'Kalbim Seninle', ago: '1 saat önce' },
  { id: 'r3', fromCity: 'Kahire', fromName: 'Yusuf', type: 'Niyetin Niyetimdir', ago: '3 saat önce' },
  { id: 'r4', fromCity: 'Sidney', type: 'Kalbim Seninle', ago: 'Dün' },
];

// Approximate geo coords (lat, lon) for the globe arcs.
export const CITY_COORDS: Record<string, { lat: number; lon: number }> = {
  İstanbul: { lat: 41.0, lon: 28.98 },
  Ankara: { lat: 39.93, lon: 32.85 },
  İzmir: { lat: 38.42, lon: 27.14 },
  Bursa: { lat: 40.19, lon: 29.06 },
  Antalya: { lat: 36.9, lon: 30.7 },
  Berlin: { lat: 52.52, lon: 13.4 },
  Londra: { lat: 51.5, lon: -0.13 },
  Paris: { lat: 48.85, lon: 2.35 },
  'New York': { lat: 40.71, lon: -74.0 },
  Tokyo: { lat: 35.68, lon: 139.69 },
  Kahire: { lat: 30.04, lon: 31.24 },
  Dubai: { lat: 25.2, lon: 55.27 },
  Sidney: { lat: -33.87, lon: 151.21 },
  Toronto: { lat: 43.65, lon: -79.38 },
  Amsterdam: { lat: 52.37, lon: 4.9 },
  Roma: { lat: 41.9, lon: 12.5 },
  Madrid: { lat: 40.42, lon: -3.7 },
  Stockholm: { lat: 59.33, lon: 18.07 },
  Bakü: { lat: 40.41, lon: 49.87 },
  Saraybosna: { lat: 43.86, lon: 18.41 },
};
