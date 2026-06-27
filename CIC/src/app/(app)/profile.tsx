import { useRouter } from 'expo-router';
import {
  Bell,
  ChevronRight,
  Flame,
  Globe,
  Heart,
  Info,
  Leaf,
  Link2,
  Lock,
  LogOut,
  Sparkles,
  X,
} from 'lucide-react-native';
import { ComponentType, useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  FadeOut,
  SlideInDown,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Polygon } from 'react-native-svg';

import { Screen } from '@/components/screen';
import { GeometryDivider } from '@/components/ui/geometry-divider';
import { RitualCard } from '@/components/ui/ritual-card';
import { SacredButton } from '@/components/ui/sacred-button';
import { palette } from '@/constants/palette';
import { useIntention } from '@/lib/store';

type IconProps = { size?: number; color?: string; strokeWidth?: number };

export default function ProfileScreen() {
  const router = useRouter();
  const { name, city, chainsJoined, wishesPlanted, lightSent, gratitude, reset } = useIntention();
  const [support, setSupport] = useState(false);

  const stats: { label: string; value: number; icon: ComponentType<IconProps> }[] = [
    { label: 'Zincir', value: chainsJoined, icon: Link2 },
    { label: 'Dilek', value: wishesPlanted, icon: Leaf },
    { label: 'Şükür serisi', value: 11 + gratitude.length, icon: Flame },
    { label: 'Gönderilen ışık', value: lightSent, icon: Sparkles },
  ];

  const settings: { label: string; icon: ComponentType<IconProps>; hint?: string }[] = [
    { label: 'Bildirimler', icon: Bell },
    { label: 'Dil', icon: Globe, hint: 'Türkçe' },
    { label: 'Gizlilik', icon: Lock },
    { label: 'Hakkımızda', icon: Info },
  ];

  return (
    <Screen bottomInset={96}>
      <View style={{ gap: 24 }}>
        {/* identity */}
        <View className="items-center gap-4 pt-2">
          <Identity />
          <View className="items-center">
            <Text className="font-display text-3xl font-semibold text-star">{name}</Text>
            <Text className="mt-0.5 font-ritual text-[10px] uppercase tracking-ritual text-star-faint">{city}</Text>
          </View>
        </View>

        {/* stats */}
        <View className="flex-row flex-wrap justify-between gap-y-3">
          {stats.map(({ label, value, icon: Icon }) => (
            <RitualCard key={label} className="gap-2 p-4" style={{ width: '48%' }}>
              <Icon size={20} color={palette.goldBright} strokeWidth={1.5} />
              <Text className="font-display text-2xl font-semibold text-star">{value.toLocaleString('tr-TR')}</Text>
              <Text className="font-ritual text-[9px] uppercase tracking-ritual text-star-faint">{label}</Text>
            </RitualCard>
          ))}
        </View>

        {/* support */}
        <RitualCard glow="gold" bordered corners className="items-center gap-2">
          <Text className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Alma Verme Dengesi</Text>
          <Text className="font-display text-4xl font-semibold text-gold-bright">$1</Text>
          <Text className="text-center font-sans text-sm leading-relaxed text-star-dim">
            Sembolik bir katkı, sistemin sürdürülebilirliği için. Abonelik yok. Belirli günlerde Dünya Şifası herkese
            ücretsiz.
          </Text>
          <SacredButton variant="solid" onPress={() => setSupport(true)} label="Destek Ol" />
        </RitualCard>

        <GeometryDivider />

        {/* settings */}
        <View className="overflow-hidden rounded-2xl border border-white/5 bg-indigo-deep/50">
          {settings.map(({ label, icon: Icon, hint }) => (
            <Pressable key={label} className="flex-row items-center gap-3 border-b border-white/5 px-4 py-3.5">
              <Icon size={18} color={palette.starDim} strokeWidth={1.6} />
              <Text style={{ flex: 1 }} className="font-sans text-sm text-star">
                {label}
              </Text>
              {hint && <Text className="font-sans text-xs text-star-faint">{hint}</Text>}
              <ChevronRight size={16} color={palette.starFaint} strokeWidth={1.6} />
            </Pressable>
          ))}
          <Pressable
            onPress={() => {
              reset();
              router.replace('/welcome');
            }}
            className="flex-row items-center gap-3 px-4 py-3.5">
            <LogOut size={18} color={palette.starFaint} strokeWidth={1.6} />
            <Text style={{ flex: 1 }} className="font-sans text-sm text-star-dim">
              Çıkış
            </Text>
          </Pressable>
        </View>

        <Text className="pb-2 text-center font-display-italic text-sm text-star-faint">Biz BİRİZ ve BAĞLIYIZ.</Text>
      </View>

      {support && (
        <Animated.View
          entering={FadeIn}
          exiting={FadeOut}
          style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(8,5,31,0.7)', justifyContent: 'flex-end' }}>
          <Pressable style={{ position: 'absolute', inset: 0 }} onPress={() => setSupport(false)} />
          <Animated.View entering={SlideInDown} style={{ padding: 20, paddingBottom: 32 }}>
            <RitualCard glow="gold" bordered className="items-center gap-3">
              <Pressable onPress={() => setSupport(false)} hitSlop={10} style={{ position: 'absolute', right: 16, top: 16, zIndex: 10 }}>
                <X size={20} color={palette.starFaint} strokeWidth={1.6} />
              </Pressable>
              <Heart size={32} color={palette.goldBright} strokeWidth={1.4} />
              <Text className="font-display text-2xl font-semibold text-star">Teşekkürler, {name}.</Text>
              <Text className="text-center font-sans text-sm leading-relaxed text-star-dim">
                Katkın, bu zincirin canlı kalmasına yardım ediyor. Verdiğin, çoğalıp sana dönecek.
              </Text>
            </RitualCard>
          </Animated.View>
        </Animated.View>
      )}
    </Screen>
  );
}

function Identity() {
  const spin = useSharedValue(0);
  useEffect(() => {
    spin.value = withRepeat(withTiming(1, { duration: 60000, easing: Easing.linear }), -1, false);
  }, [spin]);
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${spin.value * 360}deg` }] }));
  const c = palette.gold;
  return (
    <View style={{ width: 96, height: 96, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={[{ width: 96, height: 96 }, style]}>
        <Svg width="100%" height="100%" viewBox="0 0 100 100">
          <Circle cx={50} cy={50} r={46} stroke={c} strokeWidth={0.8} opacity={0.4} fill="none" />
          <Polygon points="50,14 81,68 19,68" stroke={c} strokeWidth={0.8} fill="none" />
          <Polygon points="50,86 19,32 81,32" stroke={c} strokeWidth={0.8} fill="none" />
          <Circle cx={50} cy={50} r={22} stroke={c} strokeWidth={0.6} opacity={0.6} fill="none" />
        </Svg>
      </Animated.View>
      <View
        style={{ position: 'absolute', width: 12, height: 12, borderRadius: 6, backgroundColor: c, shadowColor: c, shadowOpacity: 0.9, shadowRadius: 16 }}
      />
    </View>
  );
}
