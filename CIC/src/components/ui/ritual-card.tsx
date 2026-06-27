import { ReactNode } from 'react';
import { View, ViewProps } from 'react-native';

import { cyanGlow, goldGlow, violetGlow } from '@/constants/palette';
import { cn } from '@/lib/utils';

type Props = ViewProps & {
  glow?: 'none' | 'gold' | 'cyan' | 'violet';
  bordered?: boolean;
  corners?: boolean;
  className?: string;
  children?: ReactNode;
};

function Corner({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) {
  const map = {
    tl: 'left-0 top-0 border-l border-t',
    tr: 'right-0 top-0 border-r border-t',
    bl: 'bottom-0 left-0 border-b border-l',
    br: 'bottom-0 right-0 border-b border-r',
  } as const;
  return <View pointerEvents="none" className={cn('absolute h-4 w-4 border-gold/50', map[pos])} />;
}

export function RitualCard({
  glow = 'none',
  bordered = false,
  corners = false,
  className,
  style,
  children,
  ...props
}: Props) {
  const glowStyle = glow === 'gold' ? goldGlow : glow === 'cyan' ? cyanGlow : glow === 'violet' ? violetGlow : undefined;
  return (
    <View
      className={cn(
        'relative rounded-2xl bg-indigo-deep/70 p-6',
        bordered ? 'border border-gold/25' : 'border border-white/5',
        className,
      )}
      style={[glowStyle, style]}
      {...props}>
      {corners && (
        <>
          <Corner pos="tl" />
          <Corner pos="tr" />
          <Corner pos="bl" />
          <Corner pos="br" />
        </>
      )}
      {children}
    </View>
  );
}
