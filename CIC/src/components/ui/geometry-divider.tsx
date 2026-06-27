import { LinearGradient } from 'expo-linear-gradient';
import { View, ViewStyle } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { palette } from '@/constants/palette';

export function GeometryDivider({ style }: { style?: ViewStyle }) {
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 8 }, style]}>
      <LinearGradient
        colors={['transparent', 'rgba(212,175,55,0.4)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ flex: 1, height: 1 }}
      />
      <Svg width={56} height={20} viewBox="0 0 60 24">
        <Circle cx={30} cy={12} r={6} stroke={palette.gold} strokeOpacity={0.7} strokeWidth={0.7} fill="none" />
        <Circle cx={24} cy={12} r={6} stroke={palette.gold} strokeOpacity={0.42} strokeWidth={0.5} fill="none" />
        <Circle cx={36} cy={12} r={6} stroke={palette.gold} strokeOpacity={0.42} strokeWidth={0.5} fill="none" />
        <Circle cx={30} cy={12} r={1.4} fill={palette.gold} fillOpacity={0.7} />
      </Svg>
      <LinearGradient
        colors={['rgba(212,175,55,0.4)', 'transparent']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ flex: 1, height: 1 }}
      />
    </View>
  );
}
