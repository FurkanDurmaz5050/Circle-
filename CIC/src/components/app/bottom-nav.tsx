import { BlurView } from 'expo-blur';
import { Tabs } from 'expo-router';
import { Globe2, Home, Leaf, Sparkles, User } from 'lucide-react-native';
import { ComponentProps, ComponentType } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { palette } from '@/constants/palette';
import { cn } from '@/lib/utils';

type IconProps = { size?: number; color?: string; strokeWidth?: number };

const TABS: Record<string, { label: string; icon: ComponentType<IconProps> }> = {
  index: { label: 'Ana', icon: Home },
  rituals: { label: 'Ritüel', icon: Sparkles },
  globe: { label: 'Küre', icon: Globe2 },
  tree: { label: 'Ağaç', icon: Leaf },
  profile: { label: 'Sen', icon: User },
};

const ORDER = ['index', 'rituals', 'globe', 'tree', 'profile'];

type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

export function BottomNav({ state, navigation }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        paddingBottom: insets.bottom,
        borderTopWidth: 1,
        borderTopColor: 'rgba(212,175,55,0.15)',
        backgroundColor: 'rgba(8,5,31,0.6)',
        overflow: 'hidden',
      }}>
      <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
      <View style={{ flexDirection: 'row', paddingHorizontal: 8 }}>
        {ORDER.map((name) => {
          const route = state.routes.find((r) => r.name === name);
          if (!route) return null;
          const cfg = TABS[name];
          const active = state.routes[state.index].name === name;
          const Icon = cfg.icon;

          return (
            <Pressable
              key={name}
              onPress={() => {
                const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (!active && !event.defaultPrevented) navigation.navigate(route.name);
              }}
              style={{ flex: 1, alignItems: 'center', paddingVertical: 12, gap: 4 }}>
              <View
                style={[
                  { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
                  active && {
                    backgroundColor: 'rgba(212,175,55,0.15)',
                    shadowColor: palette.gold,
                    shadowOpacity: 0.35,
                    shadowRadius: 12,
                    shadowOffset: { width: 0, height: 0 },
                  },
                ]}>
                <Icon size={18} color={active ? palette.goldBright : palette.starFaint} strokeWidth={1.6} />
              </View>
              <Text
                className={cn(
                  'font-ritual text-[9px] uppercase',
                  active ? 'text-gold-bright' : 'text-star-faint',
                )}
                style={{ letterSpacing: 1.5 }}>
                {cfg.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
