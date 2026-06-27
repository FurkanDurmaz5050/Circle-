import { useRouter } from 'expo-router';
import { ChevronLeft, Flame, Plus, Sparkles } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Screen } from '@/components/screen';
import { GeometryDivider } from '@/components/ui/geometry-divider';
import { MysticTextarea } from '@/components/ui/mystic-input';
import { RitualCard } from '@/components/ui/ritual-card';
import { SacredButton } from '@/components/ui/sacred-button';
import { palette } from '@/constants/palette';
import { useIntention, type GratitudeEntry } from '@/lib/store';

function streakOf(entries: GratitudeEntry[]) {
  if (entries.length === 0) return 0;
  const days = new Set(entries.map((e) => new Date(e.date).toDateString()));
  let streak = 0;
  const d = new Date();
  if (!days.has(d.toDateString())) d.setDate(d.getDate() - 1);
  while (days.has(d.toDateString())) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return Math.max(streak, entries.length > 0 ? 1 : 0);
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
}

export default function GratitudeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { gratitude, addGratitude } = useIntention();
  const [text, setText] = useState('');
  const streak = 11 + streakOf(gratitude);

  return (
    <Screen bottomInset={40}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={{ position: 'absolute', left: 0, top: insets.top - 6 }}>
        <ChevronLeft size={26} color={palette.starFaint} strokeWidth={1.6} />
      </Pressable>
      <View style={{ gap: 24 }}>
        <View className="items-center gap-2">
          <Text className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Şükür Defteri</Text>
          <Text className="text-center font-display text-3xl font-semibold text-star">Şükür frekansı yükseltir</Text>
          <View className="mt-1 flex-row items-center gap-2 rounded-full border border-gold/30 bg-gold/[0.06] px-4 py-1.5">
            <Flame size={16} color={palette.goldBright} strokeWidth={1.6} />
            <Text className="font-ritual text-[10px] uppercase tracking-ritual text-gold-bright">
              {streak} gün üst üste
            </Text>
          </View>
        </View>

        <RitualCard glow="gold" bordered className="gap-3">
          <Text className="font-display text-lg text-star">Bugün ne için şükrediyorsun?</Text>
          <MysticTextarea
            value={text}
            onChangeText={(v) => setText(v.slice(0, 280))}
            placeholder="Küçük bir an, bir nefes, bir yüz... her şey olabilir."
            style={{ minHeight: 90 }}
          />
          <SacredButton
            variant="solid"
            fullWidth
            disabled={!text.trim()}
            onPress={() => {
              addGratitude(text.trim());
              setText('');
            }}
            label="Şükrünü Ekle"
            icon={<Plus size={16} color={palette.void} strokeWidth={2} />}
          />
        </RitualCard>

        {gratitude.length === 0 ? (
          <Text className="px-2 text-center font-sans text-sm leading-relaxed text-star-faint">
            Henüz bir şükrün yok. Her gün küçük bir şükür, kalbini hafifletir.
          </Text>
        ) : (
          <View style={{ gap: 4 }}>
            <Text className="px-1 font-ritual text-[10px] uppercase tracking-ritual text-star-faint">
              Geçmiş şükürlerin
            </Text>
            <View style={{ paddingLeft: 20, marginTop: 8, gap: 16 }}>
              {gratitude.map((e, i) => (
                <Animated.View key={e.id} entering={FadeInDown.duration(400)} style={{ position: 'relative' }}>
                  <View
                    style={{ position: 'absolute', left: -20, top: 6, width: 7, height: 7, borderRadius: 4, backgroundColor: palette.gold }}
                  />
                  <Text className="font-ritual text-[9px] uppercase tracking-ritual text-star-faint">
                    {fmtDate(e.date)}
                  </Text>
                  <Text className="mt-1 border-b border-gold/15 pb-3 font-display text-lg leading-relaxed text-star">
                    {e.text}
                  </Text>
                  {(i + 1) % 7 === 0 && (
                    <RitualCard glow="cyan" className="mt-4 flex-row items-center gap-3 p-4">
                      <Sparkles size={20} color={palette.cyanBright} strokeWidth={1.5} />
                      <Text style={{ flex: 1 }} className="font-sans text-sm text-star-dim">
                        Bir haftadır şükür frekansındasın. Verdiğin dikkat, hayatına daha çok güzellik çekiyor.
                      </Text>
                    </RitualCard>
                  )}
                </Animated.View>
              ))}
            </View>
          </View>
        )}

        <GeometryDivider />
      </View>
    </Screen>
  );
}
