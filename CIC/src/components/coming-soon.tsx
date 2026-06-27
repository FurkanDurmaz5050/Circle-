import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FlowerOfLife } from '@/components/sacred-geometry';
import { Screen } from '@/components/screen';
import { GeometryDivider } from '@/components/ui/geometry-divider';
import { palette } from '@/constants/palette';

export function ComingSoon({
  eyebrow,
  title,
  back = false,
}: {
  eyebrow: string;
  title: string;
  back?: boolean;
}) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <Screen scroll={false} center bottomInset={96}>
      {back && (
        <Pressable
          onPress={() => router.back()}
          hitSlop={12}
          style={{ position: 'absolute', left: 20, top: insets.top + 8 }}>
          <ChevronLeft size={26} color={palette.starFaint} strokeWidth={1.6} />
        </Pressable>
      )}
      <View className="items-center gap-6">
        <FlowerOfLife size={56} opacity={0.6} />
        <Text className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">{eyebrow}</Text>
        <Text className="text-center font-display text-3xl font-semibold text-star">{title}</Text>
        <GeometryDivider style={{ alignSelf: 'stretch' }} />
        <Text className="text-center font-sans leading-relaxed text-star-dim">
          Bu bölüm yakında burada olacak. Şimdilik nefes al ve niyetinle kal.
        </Text>
      </View>
    </Screen>
  );
}
