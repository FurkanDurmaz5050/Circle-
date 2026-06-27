import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, Heart, Sparkles } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Screen } from '@/components/screen';
import { FrequencyPlayer } from '@/components/ui/frequency-player';
import { MysticInput } from '@/components/ui/mystic-input';
import { RitualCard } from '@/components/ui/ritual-card';
import { SacredButton } from '@/components/ui/sacred-button';
import { palette } from '@/constants/palette';
import { cn } from '@/lib/utils';

type Mode = 'personal' | 'mood';

function capitalize(s: string) {
  return s.charAt(0).toLocaleUpperCase('tr-TR') + s.slice(1);
}

function generate(topic: string): string[] {
  const t = topic.trim() || 'bu an';
  return [
    `${capitalize(t)} karşısında sakinim; nefesim bana yol gösteriyor.`,
    `Bu duyguya yer açıyorum, ama onun esiri değilim. Ben ${t}'dan daha büyüğüm.`,
    `Her geçen gün ${t} üzerindeki gücüm artıyor. Güvendeyim, yeterliyim, bütünüm.`,
  ];
}

const MOODS = [
  { label: 'Huzur', color: '#7FB3D5', hz: '432 Hz' },
  { label: 'Güç', color: '#D4AF37', hz: '396 Hz' },
  { label: 'Sevgi', color: '#9B59B6', hz: '528 Hz' },
  { label: 'Şükran', color: '#E8B547', hz: '639 Hz' },
  { label: 'Affediş', color: '#5BC0EB', hz: '741 Hz' },
  { label: 'Bolluk', color: '#B8923A', hz: '888 Hz' },
  { label: 'Şefkat', color: '#6B3F8C', hz: '639 Hz' },
  { label: 'Cesaret', color: '#C0392B', hz: '417 Hz' },
] as const;

export default function AffirmationsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<Mode>('personal');

  return (
    <Screen bottomInset={40}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={{ position: 'absolute', left: 0, top: insets.top - 6 }}>
        <ChevronLeft size={26} color={palette.starFaint} strokeWidth={1.6} />
      </Pressable>
      <View style={{ gap: 24 }}>
        <View className="items-center gap-2">
          <Text className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Olumlama</Text>
          <Text className="text-center font-display text-3xl font-semibold text-star">
            Kelimeler kaderini şekillendirir
          </Text>
        </View>

        <View className="flex-row rounded-full border border-star-faint/20 p-1">
          {(['personal', 'mood'] as Mode[]).map((m) => (
            <Pressable
              key={m}
              onPress={() => setMode(m)}
              className={cn('flex-1 items-center rounded-full py-2.5', mode === m && 'bg-gold')}>
              <Text
                className={cn(
                  'font-ritual text-[10px] uppercase tracking-ritual',
                  mode === m ? 'text-void' : 'text-star-faint',
                )}>
                {m === 'personal' ? 'Kişisel' : 'Hissiyat'}
              </Text>
            </Pressable>
          ))}
        </View>

        {mode === 'personal' ? (
          <Animated.View key="p" entering={FadeIn}>
            <PersonalMode />
          </Animated.View>
        ) : (
          <Animated.View key="m" entering={FadeIn}>
            <MoodMode />
          </Animated.View>
        )}
      </View>
    </Screen>
  );
}

function PersonalMode() {
  const [topic, setTopic] = useState('');
  const [cards, setCards] = useState<string[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [faved, setFaved] = useState<Record<number, boolean>>({});

  if (!cards) {
    return (
      <RitualCard glow="cyan" className="gap-4">
        <Text className="font-display text-lg text-star">Hangi konuda olumlama almak istiyorsun?</Text>
        <MysticInput value={topic} onChangeText={setTopic} placeholder="örn. iş anksiyetesi, öz güven, yas..." />
        <SacredButton
          variant="solid"
          fullWidth
          disabled={!topic.trim()}
          onPress={() => {
            setCards(generate(topic));
            setIdx(0);
            setFaved({});
          }}
          label="Olumlamalarımı Oluştur"
          icon={<Sparkles size={16} color={palette.void} strokeWidth={1.8} />}
        />
        <Text className="text-center font-sans text-xs text-star-faint">Sana özel 3 olumlama hazırlanacak.</Text>
      </RitualCard>
    );
  }

  return (
    <View style={{ gap: 20 }}>
      <View className="flex-row items-center justify-center gap-2">
        {cards.map((_, i) => (
          <View
            key={i}
            style={{ height: 4, borderRadius: 2, width: i === idx ? 28 : 10 }}
            className={i === idx ? 'bg-gold' : 'bg-star-faint/30'}
          />
        ))}
      </View>

      <Animated.View key={idx} entering={FadeIn}>
        <RitualCard glow="gold" bordered corners className="min-h-[200px] items-center justify-center gap-5">
          <Text className="text-center font-display-italic text-2xl leading-relaxed text-star">
            “{cards[idx]}”
          </Text>
          <Pressable onPress={() => setFaved((f) => ({ ...f, [idx]: !f[idx] }))} hitSlop={8}>
            <Heart
              size={24}
              color={faved[idx] ? palette.goldBright : palette.starFaint}
              fill={faved[idx] ? palette.goldBright : 'transparent'}
              strokeWidth={1.5}
            />
          </Pressable>
        </RitualCard>
      </Animated.View>

      <View className="flex-row items-center justify-between">
        <Pressable
          onPress={() => setIdx((i) => Math.max(0, i - 1))}
          disabled={idx === 0}
          style={{ opacity: idx === 0 ? 0.3 : 1 }}
          className="h-11 w-11 items-center justify-center rounded-full border border-star-faint/20">
          <ChevronLeft size={20} color={palette.starDim} strokeWidth={1.6} />
        </Pressable>
        <View style={{ flex: 1, paddingHorizontal: 16 }}>
          <FrequencyPlayer duration={30} frequency="528 Hz" label="Sesli dinle" />
        </View>
        <Pressable
          onPress={() => setIdx((i) => Math.min(cards.length - 1, i + 1))}
          disabled={idx === cards.length - 1}
          style={{ opacity: idx === cards.length - 1 ? 0.3 : 1 }}
          className="h-11 w-11 items-center justify-center rounded-full border border-star-faint/20">
          <ChevronRight size={20} color={palette.starDim} strokeWidth={1.6} />
        </Pressable>
      </View>

      <Pressable onPress={() => setCards(null)} style={{ alignSelf: 'center' }}>
        <Text className="font-ritual text-[11px] uppercase tracking-ritual text-star-faint">Başka bir konu</Text>
      </Pressable>
    </View>
  );
}

function MoodMode() {
  const [active, setActive] = useState<(typeof MOODS)[number] | null>(null);

  if (active) {
    return (
      <Animated.View entering={FadeIn} className="items-center gap-6">
        <View
          style={{
            width: 176,
            height: 176,
            borderRadius: 88,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: `${active.color}33`,
          }}>
          <Text className="font-display text-3xl font-semibold text-star">{active.label}</Text>
        </View>
        <RitualCard className="w-full">
          <Text className="text-center font-sans text-sm leading-relaxed text-star-dim">
            3 dakikalık bir yolculuk. Gözlerini kapat, nefesini bırak ve{' '}
            {active.label.toLocaleLowerCase('tr-TR')} hissinin seni doldurmasına izin ver.
          </Text>
        </RitualCard>
        <FrequencyPlayer duration={180} frequency={active.hz} label={`${active.label} frekansı`} style={{ width: '100%' }} />
        <Pressable onPress={() => setActive(null)}>
          <Text className="font-ritual text-[11px] uppercase tracking-ritual text-star-faint">Başka bir his seç</Text>
        </Pressable>
      </Animated.View>
    );
  }

  return (
    <View style={{ gap: 16 }}>
      <Text className="text-center font-sans text-sm text-star-dim">Hangi hissi hissetmek istiyorsun?</Text>
      <View className="flex-row flex-wrap justify-between gap-y-3">
        {MOODS.map((m) => (
          <Pressable
            key={m.label}
            onPress={() => setActive(m)}
            style={{ width: '48%' }}
            className="overflow-hidden rounded-2xl border border-star-faint/15 bg-star/[0.03] p-5">
            <View
              style={{ position: 'absolute', right: -16, top: -16, width: 64, height: 64, borderRadius: 32, backgroundColor: m.color, opacity: 0.4 }}
            />
            <Text className="font-display text-xl font-semibold text-star">{m.label}</Text>
            <Text className="mt-1 font-ritual text-[9px] uppercase tracking-ritual text-star-faint">{m.hz}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
