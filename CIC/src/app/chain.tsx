import { useRouter } from 'expo-router';
import { Heart, Leaf, X } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CosmosBackground } from '@/components/cosmos-background';
import { FlowerOfLife } from '@/components/sacred-geometry';
import { CountdownTimer } from '@/components/ui/countdown-timer';
import { FrequencyPlayer } from '@/components/ui/frequency-player';
import { GeometryDivider } from '@/components/ui/geometry-divider';
import { LiveCounter } from '@/components/ui/live-counter';
import { MysticTextarea } from '@/components/ui/mystic-input';
import { RitualCard } from '@/components/ui/ritual-card';
import { SacredButton } from '@/components/ui/sacred-button';
import { ChainVisualizer } from '@/components/visualizers/chain-visualizer';
import { StarField } from '@/components/visualizers/star-field';
import { palette } from '@/constants/palette';
import { useIntention } from '@/lib/store';

type Phase = 'draft' | 'ready' | 'active' | 'sealed';
const MAX = 280;

export default function ChainScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { draftIntention, setDraftIntention, joinChain } = useIntention();
  const [text, setText] = useState(draftIntention);
  const [phase, setPhase] = useState<Phase>('draft');

  if (phase === 'active') {
    return <ActiveChain text={text} onComplete={() => { joinChain(); setPhase('sealed'); }} onAbort={() => setPhase('ready')} />;
  }
  if (phase === 'sealed') {
    return <SealedChain onClose={() => router.back()} />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#08051f' }}>
      <CosmosBackground />
      <StarField density={0.5} />
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 40, paddingHorizontal: 20, gap: 28 }}
        showsVerticalScrollIndicator={false}>
        <Pressable onPress={() => router.back()} hitSlop={12} style={{ alignSelf: 'flex-end' }}>
          <X size={22} color={palette.starFaint} strokeWidth={1.6} />
        </Pressable>

        <View className="items-center gap-2">
          <Text className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Niyet Zinciri</Text>
          <Text className="text-center font-display text-3xl font-semibold text-star">Bir sonraki halka sensin</Text>
        </View>

        <RitualCard glow="gold" bordered corners>
          <View className="items-center">
            <Text className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Zincir kurulana kadar</Text>
            <CountdownTimer
              className="mt-3 text-4xl font-semibold text-gold-bright"
              style={{ textShadowColor: 'rgba(212,175,55,0.45)', textShadowRadius: 24 }}
            />
            <GeometryDivider style={{ marginVertical: 16, alignSelf: 'stretch' }} />
            <Text className="text-center font-sans text-sm leading-relaxed text-star-dim">
              Şu an <LiveCounter base={12847} className="font-sans-medium text-cyan-bright" /> kardeş niyetini
              hazırlıyor
            </Text>
          </View>
        </RitualCard>

        {phase === 'draft' ? (
          <Animated.View entering={FadeIn} style={{ gap: 16 }}>
            <Text className="font-ritual text-[10px] uppercase tracking-ritual text-cyan-ether/70">Niyetini yaz</Text>

            <View
              className="rounded-2xl p-5"
              style={{ borderWidth: 1, borderColor: 'rgba(212,175,55,0.25)', backgroundColor: 'rgba(14,11,46,0.6)' }}>
              <FlowerOfLife size={24} opacity={0.7} />
              <Text className="mt-3 font-display-italic text-[15px] leading-7 text-star-dim">
                Burada, Kolektif Zincir&apos;de her niyet, <Text className="text-gold">evrensel iyiliğe ve sevgiye</Text>{' '}
                hizmet eder. Niyetini mühürlerken <Text className="text-gold">kalbindeki ışığı</Text> hatırla; çünkü
                burada paylaşılan her dilek, sadece senin değil, bütünün huzuru içindir.{' '}
                <Text className="text-gold">Yolu sevgiye ve iyiye gitmeyen niyet, zincirimizle buluşamaz.</Text>
              </Text>
            </View>

            <MysticTextarea
              value={text}
              onChangeText={(v) => setText(v.slice(0, MAX))}
              placeholder="Kalbinden geçeni yaz..."
              style={{ minHeight: 140 }}
            />
            <View className="flex-row items-center justify-between px-1">
              <Text className="font-sans text-xs text-star-faint">Tek bir dilek, saf bir niyet</Text>
              <Text className="font-display text-xs text-star-faint">
                {text.length}/{MAX}
              </Text>
            </View>
            <SacredButton
              variant="solid"
              fullWidth
              disabled={text.trim().length === 0}
              onPress={() => {
                setDraftIntention(text.trim());
                setPhase('ready');
              }}
              label="Niyetimi Hazırla"
            />
          </Animated.View>
        ) : (
          <Animated.View entering={FadeIn} style={{ gap: 16 }}>
            <Pulse>
              <View className="rounded-2xl border border-gold/40 bg-gold/[0.06] p-4">
                <Text className="text-center font-ritual text-[10px] uppercase tracking-ritual text-gold-bright">
                  10 dakika kaldı
                </Text>
                <Text className="mt-1 text-center font-sans text-sm text-star-dim">
                  Kalbini hazırla. Nefesini yavaşlat.
                </Text>
              </View>
            </Pulse>

            <RitualCard>
              <View className="items-center">
                <Text className="font-ritual text-[10px] uppercase tracking-ritual text-star-faint">
                  Mühürlenecek niyetin
                </Text>
                <Text className="mt-3 text-center font-display-italic text-xl leading-relaxed text-star">
                  “{text.trim()}”
                </Text>
              </View>
            </RitualCard>

            <SacredButton variant="solid" fullWidth glow onPress={() => setPhase('active')} label="Hazırım" />
            <Pressable onPress={() => setPhase('draft')} style={{ alignSelf: 'center' }}>
              <Text className="font-ritual text-[11px] uppercase tracking-ritual text-star-faint">
                Niyetimi düzenle
              </Text>
            </Pressable>
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

function Pulse({ children }: { children: React.ReactNode }) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withRepeat(withTiming(1, { duration: 2400, easing: Easing.inOut(Easing.ease) }), -1, true);
  }, [p]);
  const style = useAnimatedStyle(() => ({ opacity: 0.7 + 0.3 * p.value }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

function ActiveChain({ text, onComplete, onAbort }: { text: string; onComplete: () => void; onAbort: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: palette.void }}>
      <StarField density={0.9} />
      <Pressable
        onPress={onAbort}
        hitSlop={12}
        style={{ position: 'absolute', right: 20, top: insets.top + 8, zIndex: 10 }}>
        <X size={22} color={palette.starFaint} strokeWidth={1.6} />
      </Pressable>

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 }}>
        <Animated.View entering={FadeIn.delay(300)}>
          <Text className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Zincir kuruluyor</Text>
        </Animated.View>
        <Animated.View entering={FadeIn.delay(500)}>
          <Text className="mt-2 text-center font-display-italic text-lg text-star-dim">
            <LiveCounter base={12847} className="text-cyan-bright" /> kardeş
          </Text>
        </Animated.View>

        <ChainVisualizer linkCount={11} height={170} />

        <RitualCard className="w-full max-w-sm" style={{ backgroundColor: 'rgba(8,5,31,0.4)' }}>
          <Text className="text-center font-display-italic text-lg leading-relaxed text-star">“{text.trim()}”</Text>
        </RitualCard>

        <View style={{ marginTop: 32, width: '100%', maxWidth: 360 }}>
          <FrequencyPlayer duration={60} autoStart frequency="528 Hz" label="Şifa frekansı" onComplete={onComplete} />
        </View>
      </View>

      <Animated.View
        entering={FadeIn.duration(1200)}
        style={{ paddingHorizontal: 32, paddingBottom: insets.bottom + 24, paddingTop: 12 }}>
        <Text className="text-center font-display-italic text-[17px] leading-relaxed text-star">
          Bu niyet, benim ve bütünün en yüksek hayrına ise gerçekleşsin. Değilse, onun yerine daha hayırlısı ve iyisi
          sevgiyle hayatıma aksın.
        </Text>
      </Animated.View>
    </View>
  );
}

function SealedChain({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const spin = useSharedValue(0);
  useEffect(() => {
    spin.value = withRepeat(withTiming(1, { duration: 60000, easing: Easing.linear }), -1, false);
  }, [spin]);
  const spinStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${spin.value * 360}deg` }] }));

  return (
    <View style={{ flex: 1, backgroundColor: '#08051f' }}>
      <CosmosBackground />
      <StarField density={0.5} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, gap: 24 }}>
        <Animated.View
          entering={FadeIn.duration(500)}
          style={[
            {
              width: 96,
              height: 96,
              borderRadius: 48,
              borderWidth: 1,
              borderColor: 'rgba(212,175,55,0.5)',
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: palette.gold,
              shadowOpacity: 0.35,
              shadowRadius: 24,
              shadowOffset: { width: 0, height: 0 },
            },
          ]}>
          <Animated.View style={spinStyle}>
            <FlowerOfLife size={56} opacity={1} color={palette.goldBright} />
          </Animated.View>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(300)} style={{ alignItems: 'center', gap: 12 }}>
          <Text
            className="font-display text-4xl font-semibold text-star"
            style={{ textShadowColor: 'rgba(212,175,55,0.45)', textShadowRadius: 24 }}>
            Mühürlendi.
          </Text>
          <Text className="max-w-xs text-center font-sans leading-relaxed text-star-dim">
            Niyetin zincire eklendi. Bütünün hayrına dönüştü.
          </Text>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(500)} style={{ marginTop: 8, width: '100%', maxWidth: 360, gap: 12 }}>
          <SacredButton
            variant="gold"
            fullWidth
            onPress={() => router.replace('/tree')}
            label="Dilek Ağacına Bağla"
            icon={<Leaf size={16} color={palette.goldBright} strokeWidth={1.8} />}
          />
          <SacredButton
            variant="gold"
            fullWidth
            onPress={() => router.replace('/globe')}
            label="Birine Işık Gönder"
            icon={<Heart size={16} color={palette.goldBright} strokeWidth={1.8} />}
          />
          <Pressable onPress={onClose} style={{ alignSelf: 'center', marginTop: 4 }}>
            <Text className="font-ritual text-[11px] uppercase tracking-ritual text-star-faint">Sessizce kapat</Text>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}
