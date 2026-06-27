import { useEffect, useState } from 'react';
import { Text, TextStyle } from 'react-native';

import { msToParts, nextRitual } from '@/lib/ritual';
import { cn } from '@/lib/utils';

export function CountdownTimer({
  className,
  style,
  targetMs,
}: {
  className?: string;
  style?: TextStyle;
  targetMs?: number;
}) {
  const [target] = useState(() => targetMs ?? nextRitual().date.getTime());
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const { h, m, s } = msToParts(target - now);
  return (
    <Text className={cn('font-display', className)} style={style}>
      {h}:{m}:{s}
    </Text>
  );
}
