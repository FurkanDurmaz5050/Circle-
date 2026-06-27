import { useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedProps,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, {
  Circle,
  ClipPath,
  Defs,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Stop,
} from 'react-native-svg';

import { CITY_COORDS } from '@/lib/mock';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const R = 130;
const CX = 150;
const CY = 150;
const D2R = Math.PI / 180;

type P3 = { x: number; y: number; z: number };

function toVec(lat: number, lon: number): P3 {
  const phi = lat * D2R;
  const lam = lon * D2R;
  return { x: Math.cos(phi) * Math.sin(lam), y: Math.sin(phi), z: Math.cos(phi) * Math.cos(lam) };
}

function project(v: P3, spin: number, tilt: number) {
  const s = spin * D2R;
  let x = v.x * Math.cos(s) - v.z * Math.sin(s);
  let z = v.x * Math.sin(s) + v.z * Math.cos(s);
  const t = tilt * D2R;
  let y = v.y * Math.cos(t) - z * Math.sin(t);
  z = v.y * Math.sin(t) + z * Math.cos(t);
  return { sx: CX + x * R, sy: CY - y * R, visible: z >= -0.05 };
}

type Props = { fromCity: string; toCity?: string; size?: number };

export function GlobeLight({ fromCity, toCity, size = 300 }: Props) {
  const tilt = -18;
  const [spin, setSpin] = useState(20);
  const idleSpin = useRef(20);

  useEffect(() => {
    if (toCity) return;
    const id = setInterval(() => {
      idleSpin.current = (idleSpin.current + 0.9) % 360;
      setSpin(idleSpin.current);
    }, 50);
    return () => clearInterval(id);
  }, [toCity]);

  const activeSpin = useMemo(() => {
    if (!toCity) return spin;
    const a = CITY_COORDS[fromCity];
    const b = CITY_COORDS[toCity];
    if (!a || !b) return spin;
    return -(a.lon + b.lon) / 2;
  }, [toCity, fromCity, spin]);

  const parallels = [-60, -30, 0, 30, 60];
  const meridians = [0, 30, 60, 90, 120, 150];

  const graticule = useMemo(() => {
    const lines: string[] = [];
    for (const lat of parallels) {
      const pts = Array.from({ length: 40 }, (_, i) => project(toVec(lat, -180 + (i / 39) * 360), activeSpin, tilt));
      lines.push(pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.sx.toFixed(1)} ${p.sy.toFixed(1)}`).join(' '));
    }
    for (const lon of meridians) {
      const pts = Array.from({ length: 40 }, (_, i) => project(toVec(-90 + (i / 39) * 180, lon), activeSpin, tilt));
      lines.push(pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.sx.toFixed(1)} ${p.sy.toFixed(1)}`).join(' '));
    }
    return lines;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSpin]);

  const dots = useMemo(
    () => Object.entries(CITY_COORDS).map(([name, c]) => ({ name, ...project(toVec(c.lat, c.lon), activeSpin, tilt) })),
    [activeSpin],
  );

  const arc = useMemo(() => {
    if (!toCity) return null;
    const a = CITY_COORDS[fromCity];
    const b = CITY_COORDS[toCity];
    if (!a || !b) return null;
    const pa = project(toVec(a.lat, a.lon), activeSpin, tilt);
    const pb = project(toVec(b.lat, b.lon), activeSpin, tilt);
    const mx = (pa.sx + pb.sx) / 2;
    const my = (pa.sy + pb.sy) / 2;
    const dx = mx - CX;
    const dy = my - CY;
    const len = Math.hypot(dx, dy) || 1;
    const cx = mx + (dx / len) * 60;
    const cy = my + (dy / len) * 60;
    return { pa, pb, cx, cy, d: `M${pa.sx} ${pa.sy} Q${cx} ${cy} ${pb.sx} ${pb.sy}` };
  }, [toCity, fromCity, activeSpin]);

  // travelling light pulse along the arc
  const t = useSharedValue(0);
  useEffect(() => {
    if (arc) {
      t.value = 0;
      t.value = withRepeat(withTiming(1, { duration: 1800, easing: Easing.linear }), -1, false);
    }
  }, [arc, t]);

  const pulseProps = useAnimatedProps(() => {
    if (!arc) return { cx: 0, cy: 0, opacity: 0 };
    const u = 1 - t.value;
    const cx = u * u * arc.pa.sx + 2 * u * t.value * arc.cx + t.value * t.value * arc.pb.sx;
    const cy = u * u * arc.pa.sy + 2 * u * t.value * arc.cy + t.value * t.value * arc.pb.sy;
    const op = Math.sin(Math.PI * t.value);
    return { cx, cy, opacity: op };
  });

  return (
    <View style={{ width: size, height: size, alignSelf: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 300 300">
        <Defs>
          <RadialGradient id="globe-fill" cx="38%" cy="32%" r="75%">
            <Stop offset="0%" stopColor="#1E2557" />
            <Stop offset="70%" stopColor="#14193F" />
            <Stop offset="100%" stopColor="#060818" />
          </RadialGradient>
          <RadialGradient id="globe-glow" cx="50%" cy="50%" r="50%">
            <Stop offset="70%" stopColor="rgba(91,192,235,0)" />
            <Stop offset="100%" stopColor="rgba(91,192,235,0.25)" />
          </RadialGradient>
          <LinearGradient id="arc-grad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0%" stopColor="#E8B547" />
            <Stop offset="100%" stopColor="#5BC0EB" />
          </LinearGradient>
          <ClipPath id="sphere-clip">
            <Circle cx={CX} cy={CY} r={R} />
          </ClipPath>
        </Defs>

        <Circle cx={CX} cy={CY} r={R + 6} fill="url(#globe-glow)" />
        <Circle cx={CX} cy={CY} r={R} fill="url(#globe-fill)" stroke="rgba(212,175,55,0.25)" strokeWidth={1} />

        <G clipPath="url(#sphere-clip)">
          {graticule.map((d, i) => (
            <Path key={i} d={d} stroke="rgba(127,179,213,0.18)" strokeWidth={0.6} fill="none" opacity={0.7} />
          ))}
        </G>

        {dots.map((d) => {
          if (!d.visible) return null;
          const isEndpoint = d.name === fromCity || d.name === toCity;
          return (
            <Circle
              key={d.name}
              cx={d.sx}
              cy={d.sy}
              r={isEndpoint ? 3.5 : 1.4}
              fill={isEndpoint ? '#E8B547' : '#7FB3D5'}
              opacity={isEndpoint ? 1 : 0.55}
            />
          );
        })}

        {arc && (
          <>
            <Path d={arc.d} stroke="url(#arc-grad)" strokeWidth={2} fill="none" strokeLinecap="round" />
            <AnimatedCircle r={3} fill="#ffffff" animatedProps={pulseProps} />
          </>
        )}
      </Svg>
    </View>
  );
}
