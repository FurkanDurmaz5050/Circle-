import { useEffect } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { palette } from '@/constants/palette';

// Seven-circle Flower of Life motif.
export function FlowerOfLife({
  size = 24,
  color = palette.gold,
  opacity = 0.7,
}: {
  size?: number;
  color?: string;
  opacity?: number;
}) {
  const r = 6;
  const cx = 12;
  const cy = 12;
  const ring = Array.from({ length: 6 }, (_, i) => {
    const a = (i * 60 * Math.PI) / 180;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" opacity={opacity}>
      <Circle cx={cx} cy={cy} r={r} stroke={color} strokeWidth={0.6} fill="none" />
      {ring.map((p, i) => (
        <Circle key={i} cx={p.x} cy={p.y} r={r} stroke={color} strokeWidth={0.6} fill="none" />
      ))}
    </Svg>
  );
}

// Large slowly-rotating sacred geometry backdrop (for onboarding / takeovers).
export function SacredGeometry({ opacity = 0.3 }: { opacity?: number }) {
  const { width } = useWindowDimensions();
  const size = width * 0.95;
  const spin = useSharedValue(0);

  useEffect(() => {
    spin.value = withRepeat(withTiming(1, { duration: 60000, easing: Easing.linear }), -1, false);
  }, [spin]);

  const style = useAnimatedStyle(() => ({
    transform: [{ rotate: `${spin.value * 360}deg` }],
  }));

  const r = 30;
  const cx = 50;
  const cy = 50;
  const ring = Array.from({ length: 6 }, (_, i) => {
    const a = (i * 60 * Math.PI) / 180;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });

  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { alignItems: 'center', justifyContent: 'center' }]}>
      <Animated.View style={[{ width: size, height: size, opacity }, style]}>
        <Svg width="100%" height="100%" viewBox="0 0 100 100">
          <Circle cx={cx} cy={cy} r={46} stroke={palette.gold} strokeWidth={0.4} fill="none" />
          <Circle cx={cx} cy={cy} r={r} stroke={palette.gold} strokeWidth={0.5} fill="none" />
          {ring.map((p, i) => (
            <Circle key={i} cx={p.x} cy={p.y} r={r} stroke={palette.gold} strokeWidth={0.5} fill="none" />
          ))}
        </Svg>
      </Animated.View>
    </View>
  );
}
