import { useEffect } from 'react';
import { useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { palette } from '@/constants/palette';

// A horizontal chain of glowing ring-links with a soft traveling pulse.
// Approximates the web ChainVisualizer's "chain forming" feeling.
function Link({ index, total }: { index: number; total: number }) {
  const p = useSharedValue(0.4);

  useEffect(() => {
    const period = 2200;
    p.value = withDelay(
      (index / total) * period,
      withRepeat(withTiming(1, { duration: period / 2, easing: Easing.inOut(Easing.ease) }), -1, true),
    );
  }, [index, total, p]);

  const style = useAnimatedStyle(() => ({
    opacity: 0.35 + 0.65 * p.value,
    transform: [{ scale: 0.85 + 0.2 * p.value }],
    shadowOpacity: 0.3 + 0.5 * p.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width: 20,
          height: 20,
          borderRadius: 10,
          borderWidth: 2,
          borderColor: palette.gold,
          backgroundColor: 'rgba(212,175,55,0.12)',
          shadowColor: palette.gold,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 0 },
        },
        style,
      ]}
    />
  );
}

export function ChainVisualizer({ linkCount = 11, height = 180 }: { linkCount?: number; height?: number }) {
  const { width } = useWindowDimensions();

  return (
    <View style={{ height, width: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: Math.min(10, (width - 80) / linkCount / 2) }}>
        {Array.from({ length: linkCount }).map((_, i) => (
          <Link key={i} index={i} total={linkCount} />
        ))}
      </View>
    </View>
  );
}
