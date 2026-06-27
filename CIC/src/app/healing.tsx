import { useRouter } from 'expo-router';
import { Calendar, ChevronLeft, Globe2, X } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CosmosBackground } from '@/components/cosmos-background';
import { SacredGeometry } from '@/components/sacred-geometry';
import { Screen } from '@/components/screen';
import { FrequencyPlayer } from '@/components/ui/frequency-player';
import { GeometryDivider } from '@/components/ui/geometry-divider';
import { LiveCounter } from '@/components/ui/live-counter';
import { RitualCard } from '@/components/ui/ritual-card';
import { SacredButton } from '@/components/ui/sacred-button';
import { StarField } from '@/components/visualizers/star-field';
import { palette } from '@/constants/palette';
import { cn } from '@/lib/utils';

const UPCOMING = [
  { date: '21 Haziran', label: 'Yaz Gündönümü Şifası', soon: true },
  { date: '8 Temmuz', label: 'Kolektif Kalp Açılışı' },
  { date: '8 Ağustos', label: "Aslan Kapısı (Lion's Gate)" },
  { date: '23 Eylül', label: 'Sonbahar Ekinoksu Dengesi' },
];

export default function HealingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [joined, setJoined] = useState(false);
  const [activeDay, setActiveDay] = useState(false);

  if (activeDay) {
    return (
      <View style={{ flex: 1, backgroundColor: palette.void }}>
        <StarField density={1} />
        <SacredGeometry opacity={0.4} />
        <Pressable
          onPress={() => setActiveDay(false)}
          hitSlop={12}
          style={{ position: 'absolute', right: 20, top: insets.top + 8, zIndex: 10 }}>
          <X size={22} color={palette.starFaint} strokeWidth={1.6} />
        </Pressable>

        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28, gap: 28 }}>
          <Animated.View entering={FadeIn.delay(200)} className="items-center gap-4">
            <Text className="font-ritual text-[11px] uppercase tracking-ritual text-gold/80">Bugün</Text>
            <Text
              className="font-display text-5xl font-semibold text-star"
              style={{ textShadowColor: 'rgba(212,175,55,0.45)', textShadowRadius: 24 }}>
              Dünya Şifası
            </Text>
            <Text className="max-w-xs text-center font-sans leading-relaxed text-star-dim">
              Bugün dünyanın dört bir yanından milyonlar bir araya geliyor. Ücretsiz. Hep birlikte.
            </Text>
          </Animated.View>

          <Animated.View entering={FadeIn.delay(400)} className="items-center">
            <LiveCounter base={2847193} className="font-display text-4xl font-semibold text-cyan-bright" />
            <Text className="mt-1 font-ritual text-[10px] uppercase tracking-ritual text-star-faint">
              kardeş şu an birlikte
            </Text>
          </Animated.View>

          {joined ? (
            <View style={{ width: '100%', maxWidth: 360 }}>
              <FrequencyPlayer duration={180} autoStart frequency="528 Hz" label="Kolektif şifa" />
            </View>
          ) : (
            <SacredButton variant="solid" onPress={() => setJoined(true)} label="Şifaya Katıl" className="px-12" />
          )}
        </View>
      </View>
    );
  }

  return (
    <Screen bottomInset={40}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={{ position: 'absolute', left: 0, top: insets.top - 6 }}>
        <ChevronLeft size={26} color={palette.starFaint} strokeWidth={1.6} />
      </Pressable>
      <View style={{ gap: 24 }}>
        <View className="items-center gap-2">
          <Text className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Dünya Şifası</Text>
          <Text className="text-center font-display text-3xl font-semibold text-star">Hep birlikte iyileşiriz</Text>
        </View>

        <RitualCard className="items-center gap-3">
          <Globe2 size={32} color={palette.cyanEther} strokeWidth={1.3} />
          <Text className="font-ritual text-[10px] uppercase tracking-ritual text-star-faint">
            Bugün bir Dünya Şifası günü değil
          </Text>
          <Text className="text-center font-sans text-sm leading-relaxed text-star-dim">
            Belirli günlerde dünyanın her yerinden milyonlar aynı anda niyet eder. O gün geldiğinde burası bambaşka
            olacak.
          </Text>
          <SacredButton variant="ghost" onPress={() => setActiveDay(true)} label="Şifa gününü önizle" />
        </RitualCard>

        <GeometryDivider />

        <View style={{ gap: 12 }}>
          <Text className="px-1 font-ritual text-[10px] uppercase tracking-ritual text-star-faint">
            Yaklaşan şifa günleri
          </Text>
          {UPCOMING.map((u) => (
            <RitualCard key={u.date} glow={u.soon ? 'gold' : 'none'} bordered={u.soon} className="p-4">
              <View className="flex-row items-center gap-4">
                <View
                  className={cn(
                    'h-12 w-12 items-center justify-center rounded-xl border',
                    u.soon ? 'border-gold/40' : 'border-star-faint/20',
                  )}>
                  <Calendar size={20} color={u.soon ? palette.goldBright : palette.starDim} strokeWidth={1.5} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text className="font-display text-lg text-star">{u.label}</Text>
                  <Text className="font-ritual text-[10px] uppercase tracking-ritual text-star-faint">{u.date}</Text>
                </View>
                {u.soon && (
                  <View className="rounded-full border border-gold/30 px-2.5 py-1">
                    <Text className="font-ritual text-[8px] uppercase tracking-ritual text-gold-bright">Yakında</Text>
                  </View>
                )}
              </View>
            </RitualCard>
          ))}
        </View>
      </View>
    </Screen>
  );
}
