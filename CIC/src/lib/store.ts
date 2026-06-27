import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type GratitudeEntry = { id: string; date: string; text: string };

type IntentionState = {
  onboarded: boolean;
  name: string;
  city: string;
  intentions: string[];
  notifications: boolean;
  draftIntention: string;
  gratitude: GratitudeEntry[];
  chainsJoined: number;
  wishesPlanted: number;
  lightSent: number;
  setName: (v: string) => void;
  setCity: (v: string) => void;
  setIntentions: (v: string[]) => void;
  setNotifications: (v: boolean) => void;
  setDraftIntention: (v: string) => void;
  addGratitude: (text: string) => void;
  joinChain: () => void;
  plantWish: () => void;
  sendLight: () => void;
  completeOnboarding: (data: { name: string; city: string; intentions: string[] }) => void;
  reset: () => void;
  _hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;
};

// crypto.randomUUID is not available in the RN runtime — small fallback.
function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export const useIntention = create<IntentionState>()(
  persist(
    (set) => ({
      onboarded: false,
      name: 'Kardeş',
      city: 'İstanbul',
      intentions: [],
      notifications: true,
      draftIntention: '',
      gratitude: [],
      chainsJoined: 34,
      wishesPlanted: 12,
      lightSent: 47,
      setName: (v) => set({ name: v || 'Kardeş' }),
      setCity: (v) => set({ city: v }),
      setIntentions: (v) => set({ intentions: v }),
      setNotifications: (v) => set({ notifications: v }),
      setDraftIntention: (v) => set({ draftIntention: v }),
      addGratitude: (text) =>
        set((s) => ({
          gratitude: [{ id: uid(), date: new Date().toISOString(), text }, ...s.gratitude],
        })),
      joinChain: () => set((s) => ({ chainsJoined: s.chainsJoined + 1 })),
      plantWish: () => set((s) => ({ wishesPlanted: s.wishesPlanted + 1 })),
      sendLight: () => set((s) => ({ lightSent: s.lightSent + 1 })),
      completeOnboarding: (data) =>
        set({
          onboarded: true,
          name: data.name || 'Kardeş',
          city: data.city || 'İstanbul',
          intentions: data.intentions,
        }),
      reset: () => set({ onboarded: false, intentions: [], draftIntention: '', gratitude: [] }),
      _hasHydrated: false,
      setHasHydrated: (v) => set({ _hasHydrated: v }),
    }),
    {
      name: 'intention-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ _hasHydrated, setHasHydrated, ...rest }) => rest,
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);

export const useHasHydrated = () => useIntention((s) => s._hasHydrated);
