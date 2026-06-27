import { ReactNode } from 'react';
import { ScrollView, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CosmosBackground } from '@/components/cosmos-background';
import { StarField } from '@/components/visualizers/star-field';

type Props = {
  children: ReactNode;
  scroll?: boolean;
  starDensity?: number;
  /** extra bottom padding (e.g. to clear the tab bar) */
  bottomInset?: number;
  contentStyle?: ViewStyle;
  /** center children vertically (non-scroll only) */
  center?: boolean;
};

export function Screen({
  children,
  scroll = true,
  starDensity = 0.5,
  bottomInset = 24,
  contentStyle,
  center = false,
}: Props) {
  const insets = useSafeAreaInsets();
  const pad = {
    paddingTop: insets.top + 16,
    paddingBottom: insets.bottom + bottomInset,
    paddingHorizontal: 20,
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#08051f' }}>
      <CosmosBackground />
      <StarField density={starDensity} />
      {scroll ? (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[pad, contentStyle]}
          showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      ) : (
        <View
          style={[
            { flex: 1, justifyContent: center ? 'center' : 'flex-start' },
            pad,
            contentStyle,
          ]}>
          {children}
        </View>
      )}
    </View>
  );
}
