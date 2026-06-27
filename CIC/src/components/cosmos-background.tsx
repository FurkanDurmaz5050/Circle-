import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Svg, { Defs, Ellipse, RadialGradient, Rect, Stop } from 'react-native-svg';

import { palette } from '@/constants/palette';

// Approximates the web `bg-cosmos`: a deep indigo→void base with soft
// radial violet / mystic-purple / cyan glows layered on top.
export function CosmosBackground() {
  const { width, height } = useWindowDimensions();

  return (
    <>
      <LinearGradient
        colors={[palette.midnight, palette.void]}
        style={StyleSheet.absoluteFill}
      />
      <Svg style={StyleSheet.absoluteFill} width={width} height={height} pointerEvents="none">
        <Defs>
          <RadialGradient id="top" cx="50%" cy="-8%" rx="70%" ry="55%">
            <Stop offset="0" stopColor={palette.violetDeep} stopOpacity={0.5} />
            <Stop offset="1" stopColor={palette.violetDeep} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="bottom" cx="50%" cy="108%" rx="65%" ry="55%">
            <Stop offset="0" stopColor={palette.mysticPurple} stopOpacity={0.45} />
            <Stop offset="1" stopColor={palette.mysticPurple} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="right" cx="82%" cy="25%" rx="55%" ry="45%">
            <Stop offset="0" stopColor={palette.violet} stopOpacity={0.2} />
            <Stop offset="1" stopColor={palette.violet} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="cyan" cx="15%" cy="80%" rx="55%" ry="45%">
            <Stop offset="0" stopColor={palette.cyanBright} stopOpacity={0.1} />
            <Stop offset="1" stopColor={palette.cyanBright} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Ellipse cx={width * 0.5} cy={0} rx={width * 0.75} ry={height * 0.4} fill="url(#top)" />
        <Ellipse cx={width * 0.5} cy={height} rx={width * 0.7} ry={height * 0.4} fill="url(#bottom)" />
        <Ellipse cx={width * 0.82} cy={height * 0.25} rx={width * 0.6} ry={height * 0.3} fill="url(#right)" />
        <Ellipse cx={width * 0.15} cy={height * 0.8} rx={width * 0.6} ry={height * 0.3} fill="url(#cyan)" />
        <Rect width={0} height={0} />
      </Svg>
    </>
  );
}
