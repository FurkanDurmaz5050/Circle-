import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CosmosBackground } from '@/components/cosmos-background';
import { SacredGeometry } from '@/components/sacred-geometry';
import { GeometryDivider } from '@/components/ui/geometry-divider';
import { MysticInput } from '@/components/ui/mystic-input';
import { SacredButton } from '@/components/ui/sacred-button';
import { StarField } from '@/components/visualizers/star-field';
import { useIntention } from '@/lib/store';
import { cn } from '@/lib/utils';

const INTENTIONS = [
  { id: 'peace', label: 'İç Huzur', desc: 'Zihnimi sakinleştirmek' },
  { id: 'healing', label: 'Şifa', desc: 'Kendim ve sevdiklerim için' },
  { id: 'gratitude', label: 'Şükür', desc: 'Sahip olduklarımı görmek' },
  { id: 'connection', label: 'Bağ', desc: 'Yalnız olmadığımı hissetmek' },
  { id: 'abundance', label: 'Bolluk', desc: 'Hayatıma akan bereket' },
  { id: 'clarity', label: 'Berraklık', desc: 'Yolumu net görmek' },
];

const STEPS = 4;

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const completeOnboarding = useIntention((s) => s.completeOnboarding);

  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(id: string) {
    setSelected((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  }

  function next() {
    if (step < STEPS - 1) {
      setStep((s) => s + 1);
    } else {
      completeOnboarding({ name: name.trim(), city: city.trim(), intentions: selected });
      router.replace('/');
    }
  }

  const canProceed = step === 1 ? name.trim().length > 0 : step === 2 ? selected.length > 0 : true;

  return (
    <View style={{ flex: 1, backgroundColor: '#08051f' }}>
      <CosmosBackground />
      <StarField density={0.6} />
      <SacredGeometry opacity={0.3} />

      {/* progress dots */}
      <View
        style={{ paddingTop: insets.top + 16, flexDirection: 'row', justifyContent: 'center', gap: 8 }}>
        {Array.from({ length: STEPS }).map((_, i) => (
          <View
            key={i}
            className={cn('h-1 rounded-full', i <= step ? 'w-8 bg-gold' : 'w-4 bg-star-faint/25')}
          />
        ))}
      </View>

      {/* step content */}
      <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 24 }}>
        <Animated.View key={step} entering={FadeIn.duration(450)} exiting={FadeOut.duration(200)}>
          {step === 0 && (
            <View className="items-center gap-6">
              <Text className="font-ritual text-[11px] uppercase tracking-ritual text-gold/80">Hoş geldin</Text>
              <Text className="text-center font-display text-4xl font-semibold leading-tight text-star">
                Bir ritüele başlamak üzeresin
              </Text>
              <GeometryDivider />
              <Text className="text-center font-sans leading-relaxed text-star-dim">
                Niyet, sessizce evrene bıraktığın bir tohumdur. Burada o tohumu binlerce kalple birlikte
                ekeceksin. Acele yok. Sadece nefes al.
              </Text>
            </View>
          )}

          {step === 1 && (
            <View className="items-center gap-6">
              <Text className="font-ritual text-[11px] uppercase tracking-ritual text-gold/80">
                Sana nasıl hitap edelim?
              </Text>
              <Text className="text-center font-display text-3xl font-semibold text-star">
                İsmin bir niyettir
              </Text>
              <GeometryDivider />
              <View className="w-full gap-4">
                <MysticInput
                  autoFocus
                  value={name}
                  onChangeText={setName}
                  placeholder="İsmin ya da takma adın"
                  textCenter
                />
                <MysticInput
                  value={city}
                  onChangeText={setCity}
                  placeholder="Şehrin (örn. İstanbul)"
                  textCenter
                />
              </View>
            </View>
          )}

          {step === 2 && (
            <View className="items-center gap-6">
              <Text className="font-ritual text-[11px] uppercase tracking-ritual text-gold/80">Niyetini seç</Text>
              <Text className="text-center font-display text-3xl font-semibold text-star">
                Kalbin neyi arıyor?
              </Text>
              <Text className="font-sans text-sm text-star-faint">Birden fazla seçebilirsin</Text>
              <View className="w-full flex-row flex-wrap justify-between gap-y-3">
                {INTENTIONS.map((it) => {
                  const active = selected.includes(it.id);
                  return (
                    <Pressable
                      key={it.id}
                      onPress={() => toggle(it.id)}
                      style={{ width: '48%' }}
                      className={cn(
                        'rounded-2xl border p-4',
                        active ? 'border-gold bg-gold/10' : 'border-star-faint/15 bg-star/[0.03]',
                      )}>
                      <Text className="font-display text-lg font-semibold text-star">{it.label}</Text>
                      <Text className="mt-1 font-sans text-xs leading-relaxed text-star-faint">{it.desc}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}

          {step === 3 && (
            <View className="items-center gap-6">
              <Text className="font-ritual text-[11px] uppercase tracking-ritual text-gold/80">
                Hazırsın, {name.trim() || 'Yolcu'}
              </Text>
              <Text className="text-center font-display text-3xl font-semibold leading-tight text-star">
                Zincir seni bekliyor
              </Text>
              <GeometryDivider />
              <Text className="text-center font-sans leading-relaxed text-star-dim">
                Şu an dünyanın dört bir yanında binlerce kişi niyet ediyor. Bir sonraki kolektif niyet anında
                sen de aralarında olacaksın.
              </Text>
            </View>
          )}
        </Animated.View>
      </View>

      {/* footer */}
      <View style={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 24, gap: 16, alignItems: 'center' }}>
        <SacredButton
          variant="solid"
          fullWidth
          disabled={!canProceed}
          onPress={next}
          label={step === STEPS - 1 ? 'Ritüele Başla' : 'Devam Et'}
        />
        {step > 0 && (
          <Pressable onPress={() => setStep((s) => s - 1)}>
            <Text className="font-ritual text-[11px] uppercase tracking-ritual text-star-faint">Geri</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}
