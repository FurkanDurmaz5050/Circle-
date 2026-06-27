import { useEffect, useState } from 'react';
import { Text, TextStyle } from 'react-native';

import { cn } from '@/lib/utils';

export function LiveCounter({
  base,
  className,
  style,
}: {
  base: number;
  className?: string;
  style?: TextStyle;
}) {
  const [count, setCount] = useState(base);
  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * 4) + 1);
    }, 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <Text className={cn(className)} style={style}>
      {count.toLocaleString('tr-TR')}
    </Text>
  );
}
