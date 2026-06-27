import { Bell, Sunrise, Sunset } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { Screen } from '@/components/screen';
import { FrequencyPlayer } from '@/components/ui/frequency-player';
import { GeometryDivider } from '@/components/ui/geometry-divider';
import { RitualCard } from '@/components/ui/ritual-card';
import { palette } from '@/constants/palette';
import { cn } from '@/lib/utils';

const DAWN =
  'Yeni bir gün, yeni bir nefes. Bugün olduğum kişiyle barışığım; önümdeki saatler bana açılıyor.';
const DUSK =
  'Günü olduğu gibi bırakıyorum. Yaptıklarım yeterliydi. Şimdi dinlenmeye, şükretmeye ve bırakmaya izin veriyorum.';

export default function RitualsScreen() {
  const [auto, setAuto] = useState(true);
  const hour = new Date().getHours();
  const isDawnTime = hour < 14;

  return (
    <Screen bottomInset={96}>
      <View style={{ gap: 24 }}>
        <View className="items-center gap-2">
          <Text className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Sabah & Akşam</Text>
          <Text className="text-center font-display text-3xl font-semibold text-star">Günün iki eşiği</Text>
          <View className="mt-1 flex-row items-center gap-3">
            <View className="flex-row items-center gap-1.5">
              <Sunrise size={14} color={palette.goldBright} strokeWidth={1.6} />
              <Text className="font-ritual text-[10px] uppercase tracking-ritual text-star-dim">05:47</Text>
            </View>
            <Text className="text-star-faint">·</Text>
            <View className="flex-row items-center gap-1.5">
              <Sunset size={14} color={palette.violet} strokeWidth={1.6} />
              <Text className="font-ritual text-[10px] uppercase tracking-ritual text-star-dim">20:23</Text>
            </View>
          </View>
        </View>

        <Pressable
          onPress={() => setAuto((a) => !a)}
          className="flex-row items-center justify-between rounded-2xl border border-star-faint/15 bg-star/[0.03] px-4 py-3">
          <View className="flex-row items-center gap-2.5">
            <Bell size={16} color={palette.goldBright} strokeWidth={1.6} />
            <Text className="font-sans text-sm text-star-dim">Otomatik hatırlatma</Text>
          </View>
          <Toggle on={auto} />
        </Pressable>

        <RitualBlock kind="dawn" active={isDawnTime} title="Şafak Olumlaması" time="05:47" text={DAWN} hz="432 Hz" />
        <GeometryDivider />
        <RitualBlock kind="dusk" active={!isDawnTime} title="Akşam Olumlaması" time="20:23" text={DUSK} hz="396 Hz" />
      </View>
    </Screen>
  );
}

function Toggle({ on }: { on: boolean }) {
  const x = useSharedValue(on ? 22 : 2);
  useEffect(() => {
    x.value = withTiming(on ? 22 : 2, { duration: 220 });
  }, [on, x]);
  const style = useAnimatedStyle(() => ({ left: x.value }));
  return (
    <View
      style={{ height: 24, width: 44, borderRadius: 12, backgroundColor: on ? palette.gold : 'rgba(107,114,153,0.3)' }}>
      <Animated.View
        style={[{ position: 'absolute', top: 2, height: 20, width: 20, borderRadius: 10, backgroundColor: palette.void }, style]}
      />
    </View>
  );
}

function RitualBlock({
  kind,
  active,
  title,
  time,
  text,
  hz,
}: {
  kind: 'dawn' | 'dusk';
  active: boolean;
  title: string;
  time: string;
  text: string;
  hz: string;
}) {
  const dawn = kind === 'dawn';
  return (
    <RitualCard glow={active ? (dawn ? 'gold' : 'violet') : 'none'} bordered={active} className="gap-4">
      <View className="flex-row items-center gap-3">
        <View
          className={cn('h-12 w-12 items-center justify-center rounded-full', dawn ? 'bg-gold/15' : 'bg-violet/20')}>
          {dawn ? (
            <Sunrise size={24} color={palette.goldBright} strokeWidth={1.4} />
          ) : (
            <Sunset size={24} color={palette.violet} strokeWidth={1.4} />
          )}
        </View>
        <View>
          <Text className="font-ritual text-[10px] uppercase tracking-ritual text-star-faint">{title}</Text>
          <Text className="font-display text-2xl font-semibold text-star">{time}</Text>
        </View>
        {active && (
          <View className="ml-auto rounded-full border border-gold/30 px-2.5 py-1">
            <Text className="font-ritual text-[8px] uppercase tracking-ritual text-gold-bright">Şimdi</Text>
          </View>
        )}
      </View>
      <Text className="font-display-italic text-lg leading-relaxed text-star">“{text}”</Text>
      <FrequencyPlayer duration={60} frequency={hz} label={dawn ? 'Şafak frekansı' : 'Akşam frekansı'} />
    </RitualCard>
  );
}
