import * as Haptics from 'expo-haptics';
import { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import { goldGlow } from '@/constants/palette';
import { cn } from '@/lib/utils';

type Variant = 'gold' | 'ghost' | 'solid';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: ReactNode;
  disabled?: boolean;
  fullWidth?: boolean;
  glow?: boolean;
  className?: string;
};

const CONTAINER: Record<Variant, string> = {
  solid: 'bg-gold',
  gold: 'border border-gold/50',
  ghost: 'border border-star-faint/30',
};

const TEXT: Record<Variant, string> = {
  solid: 'text-void',
  gold: 'text-gold-bright',
  ghost: 'text-star-dim',
};

export function SacredButton({
  label,
  onPress,
  variant = 'gold',
  icon,
  disabled = false,
  fullWidth = false,
  glow = false,
  className,
}: Props) {
  return (
    <Pressable
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        onPress?.();
      }}
      disabled={disabled}
      style={({ pressed }) => [
        glow ? goldGlow : null,
        pressed && !disabled ? { opacity: 0.85, transform: [{ translateY: 1 }] } : null,
        disabled ? { opacity: 0.3 } : null,
      ]}
      className={cn(
        'flex-row items-center justify-center gap-2 rounded-full px-7 py-3.5',
        CONTAINER[variant],
        fullWidth && 'w-full',
        className,
      )}>
      {icon}
      <Text
        className={cn('font-ritual text-xs uppercase tracking-ritual', TEXT[variant])}>
        {label}
      </Text>
    </Pressable>
  );
}

// Convenience for inline use where a View wrapper is needed.
export function ButtonRow({ children }: { children: ReactNode }) {
  return <View className="flex-row items-center gap-2">{children}</View>;
}
