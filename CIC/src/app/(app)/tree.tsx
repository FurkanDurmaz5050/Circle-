import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { X } from 'lucide-react-native';
import { ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Keyboard, Pressable, Text, TextInput, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { palette } from '@/constants/palette';
import { useIntention } from '@/lib/store';

const BG = require('../../../assets/images/dilek-bg.jpg');
const CARD_FRONT = require('../../../assets/images/dilek-card-front.png');
const CARD_BACK = require('../../../assets/images/dilek-card-back.png');
const LIGHT_SHAFT = require('../../../assets/images/light-shaft.png');
const LIGHT_BLOOM = require('../../../assets/images/light-bloom.png');

const CARD_ASPECT = 1286 / 480; // h/w
const BASE_COUNT = 127948;
const FLIP = Easing.bezier(0.4, 0.05, 0.2, 1); // web .fc3d geçişiyle aynı

const SLOTS = [
  { x: 0.34, y: 0.33 },
  { x: 0.5, y: 0.29 },
  { x: 0.64, y: 0.34 },
  { x: 0.4, y: 0.4 },
  { x: 0.6, y: 0.41 },
  { x: 0.5, y: 0.37 },
];

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const hpt = (fn: () => Promise<unknown>) => fn().catch(() => {});

function transformWish(t: string) {
  let s = (t || '').trim().replace(/\s+/g, ' ');
  if (s) s = s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);
  if (s && !/[.!?…]$/.test(s)) s += '.';
  return s;
}

// Web .fab / .tie ile aynı: altın gradyan pill, koyu yazı.
function GoldButton({
  label,
  onPress,
  disabled,
  big,
  sparkle,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  big?: boolean;
  sparkle?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        disabled ? { opacity: 0.4 } : null,
        pressed && !disabled ? { opacity: 0.9, transform: [{ translateY: 1 }] } : null,
      ]}>
      <LinearGradient
        colors={big ? ['#ecc25a', '#d4af37'] : ['#e8c558', '#cfa233']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          paddingHorizontal: big ? 22 : 16,
          paddingVertical: big ? 12 : 9,
          borderRadius: 999,
          shadowColor: palette.gold,
          shadowOpacity: big ? 0.55 : 0.4,
          shadowRadius: big ? 18 : 10,
          shadowOffset: { width: 0, height: big ? 0 : 2 },
        }}>
        {sparkle && (
          <Text style={{ color: palette.void, fontSize: 15, marginTop: -1 }}>✦</Text>
        )}
        <Text
          className="font-ritual uppercase"
          style={{ color: big ? palette.void : '#2a1c08', fontSize: big ? 11 : 10, letterSpacing: big ? 1.8 : 1.5 }}>
          {label}
        </Text>
      </LinearGradient>
    </Pressable>
  );
}

type Hung = { id: string; x: number; y: number };

export default function TreeScreen() {
  const { width: W, height: H } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { plantWish } = useIntention();

  // Biraz daha büyük; yazı alanı + üst kısım klavyenin üstünde kalacak şekilde
  const Wc = Math.min(W * 0.62, (H * 0.6) / CARD_ASPECT);
  const cardH = Wc * CARD_ASPECT;
  const tabBar = 70 + insets.bottom;

  const [showCompose, setShowCompose] = useState(false);
  const [editing, setEditing] = useState(true);
  const [draft, setDraft] = useState('');
  const [cardText, setCardText] = useState('');
  const [flying, setFlying] = useState(false);
  const [hung, setHung] = useState<Hung[]>([]);
  const [count, setCount] = useState(BASE_COUNT);
  const [msg, setMsg] = useState(false);
  const [sparkleKey, setSparkleKey] = useState(0);
  const [activeSlot, setActiveSlot] = useState(SLOTS[0]);
  const [kb, setKb] = useState(0); // klavye yüksekliği
  const [btnW, setBtnW] = useState(150); // gönder butonu genişliği (ortalamak için)

  useEffect(() => {
    const s = Keyboard.addListener('keyboardDidShow', (e) => setKb(e.endCoordinates.height));
    const h = Keyboard.addListener('keyboardDidHide', () => setKb(0));
    return () => {
      s.remove();
      h.remove();
    };
  }, []);

  const btnX = useSharedValue(0); // gönder butonu yatay kayma (sağ↔orta)
  const btnTY = useSharedValue(0); // gönder butonu dikey kayma (klavye↔tabbar)

  // gönder butonu: klavye açıkken sağ-üstte, kapalıyken orta-altta — animasyonlu geçiş
  useEffect(() => {
    const open = kb > 0;
    const centerOffset = -((W - btnW) / 2 - 16);
    btnX.value = withTiming(open ? 0 : centerOffset, { duration: 300, easing: Easing.out(Easing.cubic) });
    btnTY.value = withTiming(open ? -(kb + 10 - (tabBar + 18)) : 0, { duration: 300, easing: Easing.out(Easing.cubic) });
  }, [kb, btnW, W, tabBar, btnX, btnTY]);

  const busy = useRef(false);
  const slotIx = useRef(0);
  const cardRef = useRef<View>(null);

  const flip = useSharedValue(0); // 0 ön, 1 arka
  const composeOp = useSharedValue(0);
  const flyX = useSharedValue(0);
  const flyY = useSharedValue(0);
  const flyS = useSharedValue(1);
  const flyRot = useSharedValue(0);
  const flyRotY = useSharedValue(0);
  const arc = useSharedValue(0);
  const flash = useSharedValue(0);
  const pulse = useSharedValue(0);
  const msgOp = useSharedValue(0);
  const treeLight = useSharedValue(0); // bağlanınca yukarıdan ağaca inen ışık

  const composeStyle = useAnimatedStyle(() => ({ opacity: composeOp.value }));
  const frontStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 900 }, { rotateY: `${flip.value * 180}deg` }],
  }));
  const backStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 900 }, { rotateY: `${flip.value * 180 - 180}deg` }],
  }));
  const flashStyle = useAnimatedStyle(() => ({ opacity: flash.value }));
  const msgStyle = useAnimatedStyle(() => ({
    opacity: msgOp.value,
    transform: [{ translateY: (1 - msgOp.value) * 8 }],
  }));
  const flyOuterStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: flyX.value - Wc / 2 },
      { translateY: flyY.value - cardH / 2 - arc.value * 70 },
      { rotate: `${flyRot.value}deg` },
      { scale: flyS.value },
    ],
  }));
  // çift yüzlü dönüş (web ile aynı): ön ve arka yüz, arka yüz gizli
  const flyFrontStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 800 }, { rotateY: `${flyRotY.value}deg` }],
  }));
  const flyBackStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 800 }, { rotateY: `${flyRotY.value + 180}deg` }],
  }));
  const pulseStyle = useAnimatedStyle(() => ({
    opacity: pulse.value * 0.5,
    transform: [{ scale: 0.3 + pulse.value * 1.8 }],
  }));
  const btnStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: btnX.value }, { translateY: btnTY.value }],
  }));
  const treeBeamStyle = useAnimatedStyle(() => ({ opacity: treeLight.value }));
  const treeGlowStyle = useAnimatedStyle(() => ({
    opacity: treeLight.value * 0.8,
    transform: [{ scale: 0.7 + treeLight.value * 0.5 }],
  }));

  const openCompose = useCallback(() => {
    if (busy.current) return;
    setDraft('');
    setCardText('');
    setEditing(true);
    flip.value = 0;
    setShowCompose(true);
    composeOp.value = withTiming(1, { duration: 320 });
  }, [composeOp, flip]);

  const closeCompose = useCallback(() => {
    if (busy.current) return;
    Keyboard.dismiss();
    composeOp.value = withTiming(0, { duration: 240 });
    setTimeout(() => setShowCompose(false), 250);
  }, [composeOp]);

  const measureCard = () =>
    new Promise<{ x: number; y: number }>((res) => {
      if (!cardRef.current) return res({ x: W / 2, y: H * 0.5 });
      cardRef.current.measureInWindow((x, y, w, h) => res({ x: x + w / 2, y: y + h / 2 }));
    });

  async function send() {
    const raw = draft.trim();
    if (!raw || busy.current) return;
    busy.current = true;
    Keyboard.dismiss();
    setEditing(false);
    setCardText(raw);
    hpt(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium));

    // 1 — kart arkasına dönüyor (niyet işleniyor)
    flip.value = withTiming(1, { duration: 850, easing: FLIP });
    await sleep(950);
    hpt(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light));
    await sleep(700);

    // 2 — öne dönüyor: dönüştürülmüş niyet
    setCardText(transformWish(raw));
    flip.value = withTiming(0, { duration: 850, easing: FLIP });
    await sleep(950);
    await sleep(2600); // dönüşmüş niyet üzerinde bekle

    await fly();
  }

  async function fly() {
    const slot = SLOTS[slotIx.current % SLOTS.length];
    slotIx.current += 1;
    setActiveSlot(slot);

    const start = await measureCard();
    flyX.value = start.x;
    flyY.value = start.y;
    flyS.value = 1;
    flyRot.value = 0;
    flyRotY.value = 0;
    arc.value = 0;
    setFlying(true);
    composeOp.value = withTiming(0, { duration: 280 });
    await sleep(300);
    setShowCompose(false);

    const DUR = 2600;
    const ex = slot.x * W;
    const ey = slot.y * H;
    flyX.value = withTiming(ex, { duration: DUR, easing: Easing.inOut(Easing.cubic) });
    flyY.value = withTiming(ey, { duration: DUR, easing: Easing.inOut(Easing.cubic) });
    flyS.value = withTiming(0.08, { duration: DUR, easing: Easing.in(Easing.cubic) }); // inişte küçülür, asılırken bir tık daha küçülür
    flyRotY.value = withTiming(360, { duration: DUR, easing: Easing.inOut(Easing.cubic) });
    flyRot.value = withSequence(withTiming(7, { duration: DUR / 2 }), withTiming(-4, { duration: DUR / 2 }));
    arc.value = withSequence(
      withTiming(1, { duration: DUR / 2, easing: Easing.out(Easing.sin) }),
      withTiming(0, { duration: DUR / 2, easing: Easing.in(Easing.sin) }),
    );

    // ışık gösterisi — web'deki gibi yavaş beyazlama + yükselen ışıltılar + parlama
    flash.value = withSequence(withTiming(0.5, { duration: 500 }), withTiming(0, { duration: 2400 }));
    setSparkleKey((k) => k + 1);
    pulse.value = withDelay(
      DUR - 600,
      withSequence(withTiming(1, { duration: 360 }), withTiming(0, { duration: 1700 })),
    );
    hpt(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success));
    await sleep(DUR);

    setFlying(false);
    setHung((h) => [...h, { id: uid(), x: slot.x, y: slot.y }]);
    hpt(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy));
    setCount((c) => c + 1);
    plantWish();

    // en son: yukarıdan gelen ışık sadece ağacı aydınlatır
    treeLight.value = withSequence(
      withTiming(1, { duration: 800, easing: Easing.out(Easing.cubic) }),
      withDelay(1000, withTiming(0, { duration: 1600 })),
    );

    setMsg(true);
    msgOp.value = withSequence(
      withTiming(1, { duration: 420 }),
      withDelay(1900, withTiming(0, { duration: 600 })),
    );
    await sleep(3000);
    setMsg(false);
    setDraft('');
    setCardText('');
    busy.current = false;
  }

  const writingBox = {
    position: 'absolute' as const,
    left: '16%' as const,
    width: '68%' as const,
    top: '45.5%' as const,
    height: '28.5%' as const,
    overflow: 'hidden' as const,
  };
  const writingText = {
    color: '#b8860b',
    textAlign: 'center' as const,
    fontSize: Wc * 0.079,
    lineHeight: Wc * 0.138,
    textShadowColor: 'rgba(255,205,90,0.45)',
    textShadowRadius: 6,
  };

  return (
    <View style={{ flex: 1, backgroundColor: palette.void }}>
      <Image source={BG} style={{ position: 'absolute', width: W, height: H }} contentFit="cover" />

      <LinearGradient
        colors={['rgba(8,5,31,0.65)', 'transparent'] as const}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: insets.top + 90 }}
        pointerEvents="none"
      />
      <LinearGradient
        colors={['transparent', 'rgba(8,5,31,0.9)'] as const}
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 260 }}
        pointerEvents="none"
      />

      {/* sürekli ambiyans: alttan üste süzülen yıldızımsı ışıltılar (web'deki mistik hava) */}
      <AmbientSparkles W={W} H={H} />

      {/* en son bağlanınca: yukarıdan ağaca inen GERÇEKÇİ ışık — yumuşak god-ray huzmesi + tepe bloom'u */}
      <Animated.View
        pointerEvents="none"
        style={[{ position: 'absolute', top: -H * 0.05, left: W * 0.14, width: W * 0.72, height: H * 0.64 }, treeBeamStyle]}>
        <Image source={LIGHT_SHAFT} style={{ width: '100%', height: '100%' }} contentFit="fill" />
      </Animated.View>
      <Animated.View
        pointerEvents="none"
        style={[
          { position: 'absolute', left: W * 0.5 - W * 0.45, top: H * 0.32 - W * 0.45, width: W * 0.9, height: W * 0.9 },
          treeGlowStyle,
        ]}>
        <Image source={LIGHT_BLOOM} style={{ width: '100%', height: '100%' }} contentFit="contain" />
      </Animated.View>
      {/* ışığın içinde yanıp sönen parıltılar */}
      <Animated.View pointerEvents="none" style={[{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }, treeBeamStyle]}>
        <LightShimmer W={W} H={H} />
      </Animated.View>

      {hung.map((h, i) => (
        <HungCard key={h.id} x={h.x * W} y={h.y * H} w={Math.max(9, Wc * 0.05)} latest={i === hung.length - 1} />
      ))}

      {/* kartın asıldığı yerdeki yuvarlak ışık — yumuşak bloom dokusu (sert daire değil) */}
      <Animated.View
        pointerEvents="none"
        style={[
          { position: 'absolute', left: activeSlot.x * W - 80, top: activeSlot.y * H - 80, width: 160, height: 160 },
          pulseStyle,
        ]}>
        <Image source={LIGHT_BLOOM} style={{ width: '100%', height: '100%' }} contentFit="contain" />
      </Animated.View>

      {sparkleKey > 0 && <RisingSparkles key={sparkleKey} W={W} H={H} />}

      <View style={{ position: 'absolute', top: insets.top + 8, left: 0, right: 0, alignItems: 'center' }}>
        <Text
          className="font-ritual text-[11px] uppercase tracking-ritual text-gold-soft"
          style={{ textShadowColor: 'rgba(0,0,0,0.6)', textShadowRadius: 8, textShadowOffset: { width: 0, height: 1 } }}>
          DİLEK AĞACI
        </Text>
      </View>

      <View pointerEvents="none" style={{ position: 'absolute', bottom: tabBar + 96, left: 0, right: 0 }}>
        <Text
          className="text-center font-display-italic text-sm text-star-dim"
          style={{ textShadowColor: 'rgba(0,0,0,0.7)', textShadowRadius: 8, textShadowOffset: { width: 0, height: 1 } }}>
          Bu ağaçta <Text className="text-gold">{count.toLocaleString('tr-TR')}</Text> dilek
        </Text>
      </View>

      {/* FAB — web .fab ile aynı */}
      {!showCompose && !flying && !msg && (
        <View style={{ position: 'absolute', bottom: tabBar + 20, left: 0, right: 0, alignItems: 'center' }}>
          <GoldButton big sparkle label="Niyet Gönder" onPress={openCompose} />
        </View>
      )}

      {/* uçan kart */}
      {flying && (
        <Animated.View
          pointerEvents="none"
          style={[{ position: 'absolute', left: 0, top: 0, width: Wc, height: cardH }, flyOuterStyle]}>
          <Animated.View
            style={[{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backfaceVisibility: 'hidden' }, flyFrontStyle]}>
            <Image source={CARD_FRONT} style={{ width: '100%', height: '100%' }} contentFit="contain" />
          </Animated.View>
          <Animated.View
            style={[{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backfaceVisibility: 'hidden' }, flyBackStyle]}>
            <Image source={CARD_BACK} style={{ width: '100%', height: '100%' }} contentFit="contain" />
          </Animated.View>
        </Animated.View>
      )}

      {/* beyazlama */}
      <Animated.View
        pointerEvents="none"
        style={[{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, backgroundColor: '#fff' }, flashStyle]}
      />

      {msg && (
        <Animated.View
          pointerEvents="none"
          style={[{ position: 'absolute', left: 0, right: 0, top: H * 0.5 - 16, alignItems: 'center' }, msgStyle]}>
          <Text
            className="font-display text-xl text-star"
            style={{ textShadowColor: 'rgba(0,0,0,0.6)', textShadowRadius: 10 }}>
            Dileğin ağaca emanet edildi
          </Text>
        </Animated.View>
      )}

      {/* kompoze paneli */}
      {showCompose && (
        <Animated.View style={[{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }, composeStyle]}>
          {/* boşluğa basınca SADECE klavye kapanır; paneli yalnızca sağ üstteki çarpı kapatır */}
          <Pressable
            onPress={() => Keyboard.dismiss()}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(8,5,31,0.5)' }}
          />
          {editing && (
            <Pressable onPress={closeCompose} hitSlop={12} style={{ position: 'absolute', top: insets.top + 10, right: 18, zIndex: 5 }}>
              <X size={22} color={palette.starFaint} strokeWidth={1.6} />
            </Pressable>
          )}
          {/* kart — SABİT konum: buton gidince ya da klavye açılınca yerinden oynamaz, üstü kırpılmaz */}
          <View
            ref={cardRef}
            style={{
              position: 'absolute',
              top: insets.top + 10,
              left: (W - Wc) / 2,
              width: Wc,
              height: cardH,
              shadowColor: '#000',
              shadowOpacity: 0.55,
              shadowRadius: 22,
              shadowOffset: { width: 0, height: 14 },
            }}>
            <Animated.View style={[{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backfaceVisibility: 'hidden' }, frontStyle]}>
              <Image source={CARD_FRONT} style={{ width: '100%', height: '100%' }} contentFit="contain" />
              <View style={writingBox}>
                {editing ? (
                  <TextInput
                    value={draft}
                    onChangeText={(v) => setDraft(v.slice(0, 220))}
                    placeholder="Dileğini buraya yaz…"
                    placeholderTextColor="rgba(150,110,30,0.55)"
                    multiline
                    autoFocus
                    maxLength={220}
                    textAlign="center"
                    textAlignVertical="top"
                    selectionColor={palette.gold}
                    className="font-display-italic"
                    style={[{ width: '100%', height: '100%' }, writingText]}
                  />
                ) : (
                  <Text className="font-display-italic" style={writingText} numberOfLines={6}>
                    {cardText}
                  </Text>
                )}
              </View>
            </Animated.View>
            <Animated.View style={[{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backfaceVisibility: 'hidden' }, backStyle]}>
              <Image source={CARD_BACK} style={{ width: '100%', height: '100%' }} contentFit="contain" />
            </Animated.View>
          </View>

          {/* gönder butonu — klavye açıldıkça sağ-üste, kapandıkça orta-alta ANİMASYONLU kayar */}
          {editing && (
            <Animated.View style={[{ position: 'absolute', right: 16, bottom: tabBar + 18 }, btnStyle]}>
              <View onLayout={(e) => setBtnW(e.nativeEvent.layout.width)}>
                <GoldButton label="Niyeti Gönder" onPress={send} disabled={!draft.trim()} />
              </View>
            </Animated.View>
          )}
        </Animated.View>
      )}
    </View>
  );
}

function HungCard({ x, y, w, latest }: { x: number; y: number; w: number; latest: boolean }) {
  const sway = useSharedValue(-1);
  const settle = useSharedValue(1.6); // asılırken büyükçe gelip minik boyuta küçülür
  useEffect(() => {
    sway.value = withRepeat(withTiming(1, { duration: 4200, easing: Easing.inOut(Easing.sin) }), -1, true);
    settle.value = withTiming(1, { duration: 520, easing: Easing.out(Easing.cubic) });
  }, [sway, settle]);
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: settle.value }, { rotate: `${sway.value * 2.4}deg` }],
  }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: x - w / 2,
          top: y,
          width: w,
          height: w * CARD_ASPECT,
          transformOrigin: 'top center',
          shadowColor: latest ? palette.goldBright : '#000',
          shadowOpacity: latest ? 0.85 : 0.5,
          shadowRadius: latest ? 8 : 4,
          shadowOffset: { width: 0, height: 2 },
        },
        style,
      ]}>
      <Image source={CARD_FRONT} style={{ width: '100%', height: '100%' }} contentFit="contain" />
    </Animated.View>
  );
}

function RisingSparkles({ W, H }: { W: number; H: number }): ReactNode {
  const dots = useMemo(
    () =>
      Array.from({ length: 40 }, () => ({
        x: (0.28 + Math.random() * 0.44) * W,
        startY: H * (0.78 + Math.random() * 0.16),
        rise: H * (0.5 + Math.random() * 0.32),
        drift: (Math.random() - 0.5) * 70,
        size: 2 + Math.random() * 2.8,
        delay: Math.random() * 900,
        dur: 1600 + Math.random() * 1400,
        color: Math.random() < 0.5 ? '#fff3d0' : '#ffce6a',
      })),
    [W, H],
  );
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 }}>
      {dots.map((d, i) => (
        <Spark key={i} {...d} />
      ))}
    </View>
  );
}

function Spark(d: {
  x: number;
  startY: number;
  rise: number;
  drift: number;
  size: number;
  delay: number;
  dur: number;
  color: string;
}) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withDelay(d.delay, withTiming(1, { duration: d.dur, easing: Easing.out(Easing.cubic) }));
  }, [p, d.delay, d.dur]);
  const style = useAnimatedStyle(() => ({
    opacity: p.value < 0.15 ? p.value / 0.15 : 1 - (p.value - 0.15) / 0.85,
    transform: [{ translateX: d.drift * p.value }, { translateY: -d.rise * p.value }, { scale: 1 - 0.6 * p.value }],
  }));
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: d.x,
          top: d.startY,
          width: d.size,
          height: d.size,
          borderRadius: d.size / 2,
          backgroundColor: d.color,
          shadowColor: d.color,
          shadowOpacity: 0.9,
          shadowRadius: d.size * 2,
          shadowOffset: { width: 0, height: 0 },
        },
        style,
      ]}
    />
  );
}

// Sürekli ambiyans: yanıp sönen yıldızlar + alttan üste süzülen altın ışıltılar (web populateSparkles ile aynı his).
function AmbientSparkles({ W, H }: { W: number; H: number }) {
  const twinkles = useMemo(
    () =>
      Array.from({ length: 18 }, () => ({
        x: (0.05 + Math.random() * 0.9) * W,
        y: (0.1 + Math.random() * 0.62) * H,
        size: 1 + Math.random() * 2.2,
        dur: 2200 + Math.random() * 3600,
        delay: Math.random() * 3000,
        opMax: 0.5 + Math.random() * 0.5,
        color: Math.random() < 0.4 ? '#fff6d8' : '#ffd874',
      })),
    [W, H],
  );
  const risers = useMemo(
    () =>
      Array.from({ length: 12 }, () => ({
        x: (0.08 + Math.random() * 0.84) * W,
        startY: H * (0.72 + Math.random() * 0.22),
        rise: H * (0.42 + Math.random() * 0.34),
        drift: (Math.random() - 0.5) * 44,
        size: 1 + Math.random() * 1.8,
        dur: 5200 + Math.random() * 5200,
        delay: Math.random() * 6000,
      })),
    [W, H],
  );
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 }}>
      {twinkles.map((t, i) => (
        <Twinkle key={`t${i}`} {...t} />
      ))}
      {risers.map((r, i) => (
        <RiseAmb key={`r${i}`} {...r} />
      ))}
    </View>
  );
}

function Twinkle(d: { x: number; y: number; size: number; dur: number; delay: number; opMax: number; color: string }) {
  const v = useSharedValue(0);
  useEffect(() => {
    v.value = withDelay(d.delay, withRepeat(withTiming(1, { duration: d.dur, easing: Easing.inOut(Easing.sin) }), -1, true));
  }, [v, d.delay, d.dur]);
  const style = useAnimatedStyle(() => ({
    opacity: 0.12 + (d.opMax - 0.12) * v.value,
    transform: [{ scale: 0.7 + 0.5 * v.value }],
  }));
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: d.x,
          top: d.y,
          width: d.size,
          height: d.size,
          borderRadius: d.size / 2,
          backgroundColor: d.color,
          shadowColor: d.color,
          shadowOpacity: 0.9,
          shadowRadius: d.size * 2,
          shadowOffset: { width: 0, height: 0 },
        },
        style,
      ]}
    />
  );
}

function RiseAmb(d: { x: number; startY: number; rise: number; drift: number; size: number; dur: number; delay: number }) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withDelay(d.delay, withRepeat(withTiming(1, { duration: d.dur, easing: Easing.inOut(Easing.sin) }), -1, false));
  }, [p, d.delay, d.dur]);
  const style = useAnimatedStyle(() => {
    const fade = p.value < 0.14 ? p.value / 0.14 : p.value > 0.82 ? (1 - p.value) / 0.18 : 1;
    return {
      opacity: 0.8 * fade,
      transform: [{ translateX: d.drift * p.value }, { translateY: -d.rise * p.value }],
    };
  });
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: d.x,
          top: d.startY,
          width: d.size,
          height: d.size,
          borderRadius: d.size / 2,
          backgroundColor: '#ffce6a',
          shadowColor: '#ffce6a',
          shadowOpacity: 0.85,
          shadowRadius: d.size * 2.4,
          shadowOffset: { width: 0, height: 0 },
        },
        style,
      ]}
    />
  );
}

// Işığın içinde hızlı yanıp sönen ince parıltılar (god-ray/bloom'a canlılık katar).
function LightShimmer({ W, H }: { W: number; H: number }) {
  const dots = useMemo(
    () =>
      Array.from({ length: 20 }, () => ({
        x: (0.28 + Math.random() * 0.44) * W,
        y: (0.1 + Math.random() * 0.42) * H,
        size: 1.2 + Math.random() * 2.6,
        dur: 700 + Math.random() * 1100,
        delay: Math.random() * 1200,
        color: Math.random() < 0.5 ? '#fff7df' : '#ffe49a',
      })),
    [W, H],
  );
  return (
    <>
      {dots.map((d, i) => (
        <ShimmerDot key={i} {...d} />
      ))}
    </>
  );
}

function ShimmerDot(d: { x: number; y: number; size: number; dur: number; delay: number; color: string }) {
  const v = useSharedValue(0);
  useEffect(() => {
    v.value = withDelay(d.delay, withRepeat(withTiming(1, { duration: d.dur, easing: Easing.inOut(Easing.sin) }), -1, true));
  }, [v, d.delay, d.dur]);
  const style = useAnimatedStyle(() => ({
    opacity: 0.2 + 0.8 * v.value,
    transform: [{ scale: 0.5 + v.value }],
  }));
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: d.x,
          top: d.y,
          width: d.size,
          height: d.size,
          borderRadius: d.size / 2,
          backgroundColor: d.color,
          shadowColor: d.color,
          shadowOpacity: 0.95,
          shadowRadius: d.size * 2.4,
          shadowOffset: { width: 0, height: 0 },
        },
        style,
      ]}
    />
  );
}
