import { Image } from 'expo-image';
import { useEffect, useMemo } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import { palette } from '@/constants/palette';

const TREE = require('../../../assets/images/wish-tree.png');
export const TREE_ASPECT = 1230 / 738; // height / width of the baked asset

type Props = { width: number };

type Mote = {
  x: number;
  y: number;
  size: number;
  color: string;
  dur: number;
  delay: number;
  driftX: number;
  driftY: number;
  opMin: number;
  opMax: number;
};

// A hovering, twinkling light mote (used for both bright fireflies and faint gold dust).
function Mote({ mote, box }: { mote: Mote; box: { w: number; h: number } }) {
  const p = useSharedValue(0);
  const tw = useSharedValue(0);

  useEffect(() => {
    p.value = withDelay(
      mote.delay,
      withRepeat(withTiming(1, { duration: mote.dur, easing: Easing.inOut(Easing.sin) }), -1, true),
    );
    tw.value = withDelay(
      mote.delay,
      withRepeat(withTiming(1, { duration: mote.dur * 0.6, easing: Easing.inOut(Easing.ease) }), -1, true),
    );
  }, [p, tw, mote.dur, mote.delay]);

  const style = useAnimatedStyle(() => ({
    opacity: mote.opMin + (mote.opMax - mote.opMin) * tw.value,
    transform: [
      { translateX: (p.value - 0.5) * mote.driftX },
      { translateY: (p.value - 0.5) * mote.driftY },
      { scale: 0.8 + 0.5 * tw.value },
    ],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: mote.x * box.w,
          top: mote.y * box.h,
          width: mote.size,
          height: mote.size,
          borderRadius: mote.size / 2,
          backgroundColor: mote.color,
          shadowColor: mote.color,
          shadowOpacity: 0.9,
          shadowRadius: mote.size * 2.2,
          shadowOffset: { width: 0, height: 0 },
        },
        style,
      ]}
    />
  );
}

// Glowing root tendrils that hang down below the trunk and sway gently.
function Roots({ width, top }: { width: number; top: number }) {
  const sway = useSharedValue(-1.4);
  useEffect(() => {
    sway.value = withRepeat(withTiming(1.4, { duration: 6000, easing: Easing.inOut(Easing.ease) }), -1, true);
  }, [sway]);
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${sway.value}deg` }] }));

  const h = width * 0.42;
  const cx = width * 0.5;
  // each tendril: [startX, ctrlX, endX, endYfactor]
  const tendrils: [number, number, number, number][] = [
    [-0.02, -0.12, -0.2, 0.78],
    [0.0, 0.06, -0.06, 1.0],
    [0.02, 0.14, 0.22, 0.74],
    [-0.04, -0.02, 0.04, 0.92],
    [0.05, 0.2, 0.34, 0.6],
    [-0.06, -0.2, -0.32, 0.58],
  ];

  return (
    <Animated.View
      pointerEvents="none"
      style={[{ position: 'absolute', top, left: 0, width, height: h, transformOrigin: 'top center' }, style]}>
      <Svg width={width} height={h}>
        <Defs>
          <LinearGradient id="root-grad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={palette.goldSoft} stopOpacity={0.55} />
            <Stop offset="100%" stopColor={palette.gold} stopOpacity={0} />
          </LinearGradient>
        </Defs>
        {tendrils.map(([sx, mx, ex, ey], i) => {
          const x0 = cx + sx * width;
          const x1 = cx + mx * width;
          const x2 = cx + ex * width;
          const y2 = h * ey;
          return (
            <Path
              key={i}
              d={`M${x0} 0 Q ${x1} ${y2 * 0.5} ${x2} ${y2}`}
              stroke="url(#root-grad)"
              strokeWidth={2.2 - (i % 3) * 0.5}
              strokeLinecap="round"
              fill="none"
            />
          );
        })}
        {tendrils.map(([, , ex, ey], i) => (
          <Circle key={`t${i}`} cx={cx + ex * width} cy={h * ey} r={1.8} fill={palette.goldBright} opacity={0.6} />
        ))}
      </Svg>
    </Animated.View>
  );
}

export function WishTree({ width }: Props) {
  const imageH = width * TREE_ASPECT;
  const boxH = imageH + width * 0.3; // extra room so roots hang lower
  const breathe = useSharedValue(0);

  useEffect(() => {
    breathe.value = withRepeat(withTiming(1, { duration: 6000, easing: Easing.inOut(Easing.ease) }), -1, true);
  }, [breathe]);

  const treeStyle = useAnimatedStyle(() => ({ transform: [{ scale: 1 + breathe.value * 0.015 }] }));

  const box = { w: width, h: boxH };

  // bright fireflies — sparse, colorful
  const fireflies = useMemo<Mote[]>(() => {
    const spots: [number, number][] = [
      [0.5, 0.07], [0.22, 0.14], [0.8, 0.17], [0.13, 0.27], [0.88, 0.3],
      [0.33, 0.2], [0.67, 0.22], [0.1, 0.42], [0.86, 0.44], [0.5, 0.34],
      [0.2, 0.55], [0.8, 0.53],
    ];
    return spots.map(([x, y], i) => ({
      x,
      y: y * (imageH / boxH),
      size: 3 + (i % 3) * 1.6,
      color: i % 3 === 0 ? palette.cyanBright : i % 3 === 1 ? palette.goldBright : palette.star,
      dur: 2600 + (i % 5) * 700,
      delay: (i * 230) % 2400,
      driftX: 14 + (i % 4) * 8,
      driftY: 18 + (i % 3) * 10,
      opMin: 0.25,
      opMax: 1,
    }));
  }, [imageH, boxH]);

  // gold dust cloud — many faint specks drifting through the canopy
  const dust = useMemo<Mote[]>(() => {
    return Array.from({ length: 34 }, (_, i) => {
      const rx = ((i * 9301 + 49297) % 233280) / 233280;
      const ry = ((i * 4523 + 12345) % 100000) / 100000;
      return {
        x: 0.08 + rx * 0.84,
        y: (0.05 + ry * 0.62) * (imageH / boxH),
        size: 1.4 + (i % 3) * 0.7,
        color: i % 4 === 0 ? palette.goldBright : palette.gold,
        dur: 3600 + (i % 6) * 600,
        delay: (i * 170) % 3600,
        driftX: 20 + (i % 5) * 10,
        driftY: 26 + (i % 4) * 12,
        opMin: 0.04,
        opMax: 0.32,
      };
    });
  }, [imageH, boxH]);

  return (
    <View style={{ width, height: boxH }}>
      <Roots width={width} top={imageH * 0.9} />
      <Animated.View style={[{ width, height: imageH }, treeStyle]}>
        <Image source={TREE} style={{ width, height: imageH }} contentFit="contain" />
      </Animated.View>
      {dust.map((m, i) => (
        <Mote key={`d${i}`} mote={m} box={box} />
      ))}
      {fireflies.map((m, i) => (
        <Mote key={`f${i}`} mote={m} box={box} />
      ))}
    </View>
  );
}
