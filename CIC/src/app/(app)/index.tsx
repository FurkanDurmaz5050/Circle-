import { useRouter } from 'expo-router';
import { ArrowRight, Globe2, HandHeart, Leaf, Sparkles } from 'lucide-react-native';
import { ComponentType } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Screen } from '@/components/screen';
import { CountdownTimer } from '@/components/ui/countdown-timer';
import { GeometryDivider } from '@/components/ui/geometry-divider';
import { LiveCounter } from '@/components/ui/live-counter';
import { RitualCard } from '@/components/ui/ritual-card';
import { SacredButton } from '@/components/ui/sacred-button';
import { palette } from '@/constants/palette';
import { greeting } from '@/lib/ritual';
import { useIntention } from '@/lib/store';

const AFFIRMATIONS = [
  'Bugün, var olmanın yeterli olduğunu hatırlıyorum.',
  'Nefesim beni şimdiki ana demirliyor.',
  'Verdiğim ışık, dünyayı dolaşıp bana dönüyor.',
  'Yalnız değilim; binlerce kalp benimle atıyor.',
  'İçimdeki sessizlik, en derin gücümdür.',
];

type IconProps = { size?: number; color?: string; strokeWidth?: number };
const QUICK: { href: string; label: string; icon: ComponentType<IconProps>; glow: 'gold' | 'cyan' | 'violet' }[] = [
  { href: '/gratitude', label: 'Şükür Günlüğü', icon: HandHeart, glow: 'gold' },
  { href: '/tree', label: 'Dilek Ağacı', icon: Leaf, glow: 'cyan' },
  { href: '/affirmations', label: 'Olumlamalar', icon: Sparkles, glow: 'violet' },
  { href: '/healing', label: 'Dünyaya Şifa', icon: Globe2, glow: 'cyan' },
];

export default function AppHome() {
  const router = useRouter();
  const name = useIntention((s) => s.name);
  const day = new Date().getDate();
  const affirmation = AFFIRMATIONS[day % AFFIRMATIONS.length];

  return (
    <Screen bottomInset={96}>
      <View style={{ gap: 28 }}>
        <Animated.View entering={FadeInDown.duration(600)} style={{ gap: 4 }}>
          <Text className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">{greeting()}</Text>
          <Text className="font-display text-3xl font-semibold text-star">{name}</Text>
        </Animated.View>

        {/* Next ritual */}
        <Animated.View entering={FadeInDown.duration(600).delay(60)}>
          <RitualCard glow="gold" bordered corners>
            <View className="items-center">
              <Text className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">
                Bir sonraki kolektif niyet
              </Text>
              <CountdownTimer
                className="mt-3 text-4xl font-semibold text-gold-bright"
                style={{ textShadowColor: 'rgba(212,175,55,0.45)', textShadowRadius: 24 }}
              />
              <GeometryDivider style={{ marginVertical: 16, alignSelf: 'stretch' }} />
              <Text className="text-center font-sans text-sm leading-relaxed text-star-dim">
                Şu an <LiveCounter base={12847} className="font-sans-medium text-cyan-bright" /> kişi zincire
                hazırlanıyor
              </Text>
              <SacredButton
                variant="solid"
                fullWidth
                className="mt-5"
                onPress={() => router.push('/chain')}
                label="Zincire Katıl"
                icon={<ArrowRight size={16} color={palette.void} strokeWidth={1.8} />}
              />
            </View>
          </RitualCard>
        </Animated.View>

        {/* Daily affirmation */}
        <Animated.View entering={FadeInDown.duration(600).delay(120)}>
          <RitualCard>
            <View className="items-center">
              <Text className="font-ritual text-[10px] uppercase tracking-ritual text-cyan-ether/70">
                Günün olumlaması
              </Text>
              <Text className="mt-3 text-center font-display-italic text-xl leading-relaxed text-star">
                “{affirmation}”
              </Text>
            </View>
          </RitualCard>
        </Animated.View>

        {/* Quick actions */}
        <View style={{ gap: 12 }}>
          <Text className="font-ritual text-[10px] uppercase tracking-ritual text-star-faint">Yolculuğun</Text>
          <View className="flex-row flex-wrap justify-between gap-y-3">
            {QUICK.map(({ href, label, icon: Icon, glow }, i) => (
              <Animated.View key={href} entering={FadeInDown.duration(500).delay(150 + i * 50)} style={{ width: '48%' }}>
                <Pressable onPress={() => router.push(href as never)}>
                  <RitualCard glow={glow} className="h-full gap-3 p-5">
                    <Icon size={24} color={palette.goldBright} strokeWidth={1.5} />
                    <Text className="font-display text-base font-semibold leading-tight text-star">{label}</Text>
                  </RitualCard>
                </Pressable>
              </Animated.View>
            ))}
          </View>
        </View>
      </View>
    </Screen>
  );
}
