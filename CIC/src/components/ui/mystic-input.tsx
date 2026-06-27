import { useState } from 'react';
import { TextInput, TextInputProps } from 'react-native';

import { palette } from '@/constants/palette';
import { cn } from '@/lib/utils';

type Props = TextInputProps & { className?: string; textCenter?: boolean };

export function MysticInput({ className, textCenter, style, ...props }: Props) {
  const [focused, setFocused] = useState(false);
  return (
    <TextInput
      placeholderTextColor={palette.starFaint}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={[{ borderBottomWidth: 1, borderColor: focused ? palette.gold : 'rgba(212,175,55,0.3)' }, style]}
      className={cn(
        'w-full bg-transparent px-1 py-2.5 font-sans text-base text-star',
        textCenter && 'text-center',
        className,
      )}
      {...props}
    />
  );
}

export function MysticTextarea({ className, style, ...props }: Props) {
  const [focused, setFocused] = useState(false);
  return (
    <TextInput
      multiline
      textAlignVertical="top"
      placeholderTextColor={palette.starFaint}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={[
        {
          borderWidth: 1,
          borderColor: focused ? 'rgba(212,175,55,0.6)' : 'rgba(212,175,55,0.2)',
          backgroundColor: 'rgba(8,5,31,0.4)',
          minHeight: 120,
        },
        style,
      ]}
      className={cn('w-full rounded-xl px-4 py-3 font-sans text-lg leading-relaxed text-star', className)}
      {...props}
    />
  );
}
