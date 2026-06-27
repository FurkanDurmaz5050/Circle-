import { ArrowUpRight, Check, Heart, MapPin, Sparkles } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { Screen } from '@/components/screen';
import { RitualCard } from '@/components/ui/ritual-card';
import { SacredButton } from '@/components/ui/sacred-button';
import { GlobeLight } from '@/components/visualizers/globe-light';
import { palette } from '@/constants/palette';
import { CITY_COORDS, RECEIVED, type LightType, type ReceivedLight } from '@/lib/mock';
import { useIntention } from '@/lib/store';
import { cn } from '@/lib/utils';

type Tab = 'send' | 'received';

export default function GlobeScreen() {
  const [tab, setTab] = useState<Tab>('send');

  return (
    <Screen bottomInset={96}>
      <View style={{ gap: 24 }}>
        <View className="items-center gap-2">
          <Text className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Niyetin Niyetimdir</Text>
          <Text className="text-center font-display text-3xl font-semibold text-star">Işığını gönder</Text>
        </View>

        <View className="flex-row rounded-full border border-star-faint/20 p-1">
          {(['send', 'received'] as Tab[]).map((tb) => (
            <Pressable
              key={tb}
              onPress={() => setTab(tb)}
              className={cn('flex-1 items-center rounded-full py-2.5', tab === tb && 'bg-gold')}>
              <Text
                className={cn(
                  'font-ritual text-[10px] uppercase tracking-ritual',
                  tab === tb ? 'text-void' : 'text-star-faint',
                )}>
                {tb === 'send' ? 'Gönder' : 'Aldıkların'}
              </Text>
            </Pressable>
          ))}
        </View>

        {tab === 'send' ? (
          <Animated.View key="send" entering={FadeIn}>
            <SendTab />
          </Animated.View>
        ) : (
          <Animated.View key="received" entering={FadeIn}>
            <ReceivedTab />
          </Animated.View>
        )}
      </View>
    </Screen>
  );
}

function SendTab() {
  const { city, sendLight } = useIntention();
  const cities = Object.keys(CITY_COORDS).filter((c) => c !== city);
  const [target, setTarget] = useState<string | null>(null);
  const [type, setType] = useState<LightType>('Niyetin Niyetimdir');
  const [sent, setSent] = useState(false);

  return (
    <View style={{ gap: 20 }}>
      <GlobeLight fromCity={city} toCity={sent && target ? target : undefined} size={280} />

      <Text className="text-center font-sans text-sm text-star-dim">
        <Text className="text-gold-bright">{city}</Text>
        {target ? (
          <>
            {' → '}
            <Text className="text-cyan-bright">{target}</Text>
          </>
        ) : (
          ' · bir şehir seç'
        )}
      </Text>

      {sent ? (
        <RitualCard glow="gold" bordered>
          <View className="items-center gap-3">
            <Sparkles size={28} color={palette.goldBright} strokeWidth={1.4} />
            <Text className="font-display text-xl text-star">Işığın yola çıktı.</Text>
            <Text className="text-center font-sans text-sm text-star-dim">
              {target}&apos;e {type === 'Niyetin Niyetimdir' ? 'niyetin' : 'kalbin'} ulaştı. Gönderdiğin ışık sana
              da geri gelecek.
            </Text>
            <SacredButton
              variant="gold"
              label="Bir kişiye daha gönder"
              onPress={() => {
                setSent(false);
                setTarget(null);
              }}
            />
          </View>
        </RitualCard>
      ) : (
        <>
          <View className="flex-row flex-wrap gap-2">
            {cities.slice(0, 12).map((c) => (
              <Pressable
                key={c}
                onPress={() => setTarget(c)}
                className={cn(
                  'rounded-full border px-3.5 py-2',
                  target === c ? 'border-gold bg-gold/10' : 'border-star-faint/20',
                )}>
                <Text className={cn('font-sans text-xs', target === c ? 'text-gold-bright' : 'text-star-dim')}>
                  {c}
                </Text>
              </Pressable>
            ))}
          </View>

          <View className="flex-row justify-between gap-3">
            {(['Niyetin Niyetimdir', 'Kalbim Seninle'] as LightType[]).map((tp) => (
              <Pressable
                key={tp}
                onPress={() => setType(tp)}
                style={{ width: '48%' }}
                className={cn(
                  'rounded-2xl border p-4',
                  type === tp ? 'border-gold bg-gold/10' : 'border-star-faint/15 bg-star/[0.03]',
                )}>
                <Text className="font-display text-base font-semibold text-star">{tp}</Text>
                <Text className="mt-1 font-sans text-xs text-star-faint">
                  {tp === 'Niyetin Niyetimdir' ? 'Tüm enerjinle' : 'Hafif bir dokunuş'}
                </Text>
              </Pressable>
            ))}
          </View>

          <SacredButton
            variant="solid"
            fullWidth
            disabled={!target}
            onPress={() => {
              sendLight();
              setSent(true);
            }}
            label="Işığı Gönder"
            icon={<Heart size={16} color={palette.void} strokeWidth={1.8} />}
          />
          <Text className="text-center font-sans text-xs text-star-faint">
            Başkasına gönderdiğin ışık sana da geri gelir.
          </Text>
        </>
      )}
    </View>
  );
}

function ReceivedTab() {
  const [items] = useState<ReceivedLight[]>(RECEIVED);
  const [replied, setReplied] = useState<Record<string, boolean>>({});
  const sendLight = useIntention((s) => s.sendLight);

  if (items.length === 0) {
    return (
      <RitualCard>
        <Text className="text-center font-sans text-sm text-star-dim">
          Henüz ışık almadın. İlk ışığı sen gönder.
        </Text>
      </RitualCard>
    );
  }

  return (
    <View style={{ gap: 12 }}>
      {items.map((r) => {
        const gold = r.type === 'Niyetin Niyetimdir';
        return (
          <RitualCard key={r.id} glow={gold ? 'gold' : 'cyan'} className="p-4">
            <View className="flex-row items-center gap-4">
              <View
                className={cn(
                  'h-11 w-11 items-center justify-center rounded-full',
                  gold ? 'bg-gold/15' : 'bg-cyan-bright/15',
                )}>
                <Sparkles size={20} color={gold ? palette.goldBright : palette.cyanBright} strokeWidth={1.5} />
              </View>
              <View style={{ flex: 1 }}>
                <View className="flex-row items-center gap-1.5">
                  <MapPin size={14} color={palette.starFaint} strokeWidth={1.6} />
                  <Text className="font-sans text-sm text-star">
                    {r.fromName ? `${r.fromName} · ${r.fromCity}` : r.fromCity}
                  </Text>
                </View>
                <Text className="font-sans text-xs text-star-faint">
                  {r.type} · {r.ago}
                </Text>
              </View>
              <Pressable
                disabled={replied[r.id]}
                onPress={() => {
                  setReplied((p) => ({ ...p, [r.id]: true }));
                  sendLight();
                }}
                className={cn(
                  'flex-row items-center gap-1 rounded-full border px-3 py-1.5',
                  replied[r.id] ? 'border-cyan-bright/40' : 'border-gold/40',
                )}>
                {replied[r.id] ? (
                  <Check size={12} color={palette.cyanBright} strokeWidth={2} />
                ) : (
                  <ArrowUpRight size={12} color={palette.goldBright} strokeWidth={2} />
                )}
                <Text
                  className={cn(
                    'font-ritual text-[9px] uppercase tracking-ritual',
                    replied[r.id] ? 'text-cyan-bright' : 'text-gold-bright',
                  )}>
                  {replied[r.id] ? 'Gitti' : 'Geri ışık'}
                </Text>
              </Pressable>
            </View>
          </RitualCard>
        );
      })}
    </View>
  );
}
