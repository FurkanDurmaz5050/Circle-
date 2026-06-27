import { useAudioPlayer } from 'expo-audio';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react-native';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, Text, View, ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

import { palette } from '@/constants/palette';
import { parseFreq, toneUri } from '@/lib/tone';
import { cn } from '@/lib/utils';

type Props = {
  duration?: number;
  label?: string;
  frequency?: string;
  autoStart?: boolean;
  onComplete?: () => void;
  style?: ViewStyle;
};

const R = 54;
const C = 2 * Math.PI * R;
const BARS = 28;

// Frequency player — circular progress + animated waveform, backed by a real
// looping pure tone synthesized for the given frequency (see lib/tone).
export function FrequencyPlayer({
  duration = 60,
  label = 'Frekans',
  frequency = '528 Hz',
  autoStart = false,
  onComplete,
  style,
}: Props) {
  const [playing, setPlaying] = useState(autoStart);
  const [muted, setMuted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const completed = useRef(false);

  // Real audio: a looping pure-tone generated for this frequency.
  const uri = useMemo(() => {
    try {
      return toneUri(parseFreq(frequency));
    } catch {
      return undefined;
    }
  }, [frequency]);
  const player = useAudioPlayer(uri ?? undefined);

  useEffect(() => {
    try {
      player.loop = true;
    } catch {}
  }, [player]);

  useEffect(() => {
    try {
      if (playing) player.play();
      else player.pause();
    } catch {}
  }, [playing, player]);

  useEffect(() => {
    try {
      player.volume = muted ? 0 : 0.6;
    } catch {}
  }, [muted, player]);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setElapsed((e) => {
        const next = e + 0.1;
        if (next >= duration) {
          clearInterval(id);
          if (!completed.current) {
            completed.current = true;
            onComplete?.();
          }
          setPlaying(false);
          return duration;
        }
        return next;
      });
    }, 100);
    return () => clearInterval(id);
  }, [playing, duration, onComplete]);

  const progress = Math.min(1, elapsed / duration);
  const remaining = Math.max(0, Math.ceil(duration - elapsed));
  const mm = String(Math.floor(remaining / 60)).padStart(2, '0');
  const ss = String(remaining % 60).padStart(2, '0');

  return (
    <View style={[{ alignItems: 'center', gap: 20 }, style]}>
      <View style={{ width: 144, height: 144, alignItems: 'center', justifyContent: 'center' }}>
        <Svg width={144} height={144} viewBox="0 0 120 120" style={{ transform: [{ rotate: '-90deg' }] }}>
          <Defs>
            <LinearGradient id="fp-grad" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor={palette.goldBright} />
              <Stop offset="100%" stopColor={palette.cyanBright} />
            </LinearGradient>
          </Defs>
          <Circle cx={60} cy={60} r={R} stroke="rgba(248,249,250,0.08)" strokeWidth={2} fill="none" />
          <Circle
            cx={60}
            cy={60}
            r={R}
            stroke="url(#fp-grad)"
            strokeWidth={2.5}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - progress)}
          />
        </Svg>
        <Pressable
          onPress={() => {
            if (elapsed >= duration) {
              completed.current = false;
              setElapsed(0);
            }
            setPlaying((p) => !p);
          }}
          style={[
            {
              position: 'absolute',
              width: 80,
              height: 80,
              borderRadius: 40,
              borderWidth: 1,
              borderColor: 'rgba(212,175,55,0.4)',
              backgroundColor: 'rgba(8,5,31,0.6)',
              alignItems: 'center',
              justifyContent: 'center',
            },
            playing && {
              shadowColor: palette.gold,
              shadowOpacity: 0.4,
              shadowRadius: 22,
              shadowOffset: { width: 0, height: 0 },
            },
          ]}>
          {playing ? (
            <Pause size={28} color={palette.goldBright} strokeWidth={1.6} />
          ) : (
            <Play size={28} color={palette.goldBright} strokeWidth={1.6} style={{ marginLeft: 3 }} />
          )}
        </Pressable>
      </View>

      <Waveform active={playing} />

      <View style={{ width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View>
          <Text className="font-ritual text-[10px] uppercase tracking-ritual text-cyan-ether/70">{label}</Text>
          <Text className="font-display text-lg text-star">{frequency}</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <Text className="font-display text-lg text-star-dim">
            {mm}:{ss}
          </Text>
          <Pressable onPress={() => setMuted((m) => !m)} hitSlop={8}>
            {muted ? (
              <VolumeX size={20} color={palette.starFaint} strokeWidth={1.6} />
            ) : (
              <Volume2 size={20} color={palette.starFaint} strokeWidth={1.6} />
            )}
          </Pressable>
        </View>
      </View>
    </View>
  );
}

function Bar({ index, active }: { index: number; active: boolean }) {
  const center = Math.abs(index - BARS / 2) / (BARS / 2);
  const base = 0.25 + (1 - center) * 0.75;
  const height = base * 40;
  const p = useSharedValue(0.35);

  useEffect(() => {
    if (active) {
      p.value = withDelay(
        index * 30,
        withRepeat(
          withTiming(1, { duration: 700 + (index % 5) * 180, easing: Easing.inOut(Easing.ease) }),
          -1,
          true,
        ),
      );
    } else {
      p.value = withTiming(0.35, { duration: 400 });
    }
  }, [active, index, p]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scaleY: p.value }],
    opacity: active ? 0.9 : 0.3,
  }));

  return (
    <Animated.View
      style={[
        { width: 3, height, borderRadius: 2, backgroundColor: palette.goldBright },
        style,
      ]}
    />
  );
}

function Waveform({ active }: { active: boolean }) {
  return (
    <View style={{ height: 40, width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 3 }}>
      {Array.from({ length: BARS }).map((_, i) => (
        <Bar key={i} index={i} active={active} />
      ))}
    </View>
  );
}
