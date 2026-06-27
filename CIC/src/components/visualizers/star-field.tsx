import { useEffect, useMemo } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { palette } from '@/constants/palette';

type Star = {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  twinkleMs: number;
  delay: number;
  color: string;
};

const HUES = [palette.star, palette.star, palette.star, palette.cyanEther, palette.gold];

function AnimatedStar({ star }: { star: Star }) {
  const p = useSharedValue(0);

  // start the looping twinkle once mounted
  useEffect(() => {
    p.value = withDelay(
      star.delay,
      withRepeat(
        withTiming(1, { duration: star.twinkleMs, easing: Easing.inOut(Easing.sin) }),
        -1,
        true,
      ),
    );
  }, [p, star.delay, star.twinkleMs]);

  const style = useAnimatedStyle(() => ({
    opacity: star.baseAlpha * (0.4 + 0.6 * p.value),
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: star.x,
          top: star.y,
          width: star.r * 2,
          height: star.r * 2,
          borderRadius: star.r,
          backgroundColor: star.color,
        },
        star.r > 1.2 && {
          shadowColor: star.color,
          shadowOpacity: 0.9,
          shadowRadius: star.r * 2.5,
          shadowOffset: { width: 0, height: 0 },
        },
        style,
      ]}
    />
  );
}

export function StarField({ density = 1 }: { density?: number }) {
  const { width, height } = useWindowDimensions();

  const stars = useMemo<Star[]>(() => {
    const count = Math.round(((width * height) / 9000) * density);
    return Array.from({ length: count }, (): Star => {
      const big = Math.random() > 0.9;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: big ? 1.4 + Math.random() * 1.1 : 0.5 + Math.random() * 0.9,
        baseAlpha: 0.3 + Math.random() * 0.6,
        twinkleMs: 1600 + Math.random() * 2800,
        delay: Math.random() * 2000,
        color: HUES[Math.floor(Math.random() * HUES.length)],
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, height, density]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {stars.map((s, i) => (
        <AnimatedStar key={i} star={s} />
      ))}
    </View>
  );
}
