'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type GratitudeEntry = { id: string; date: string; text: string }

type IntentionState = {
  onboarded: boolean
  name: string
  city: string
  intentions: string[]
  notifications: boolean
  draftIntention: string
  gratitude: GratitudeEntry[]
  chainsJoined: number
  wishesPlanted: number
  lightSent: number
  setName: (v: string) => void
  setCity: (v: string) => void
  setIntentions: (v: string[]) => void
  setNotifications: (v: boolean) => void
  setDraftIntention: (v: string) => void
  addGratitude: (text: string) => void
  joinChain: () => void
  plantWish: () => void
  sendLight: () => void
  completeOnboarding: (data: { name: string; city: string; intentions: string[] }) => void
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
          gratitude: [
            { id: crypto.randomUUID(), date: new Date().toISOString(), text },
            ...s.gratitude,
          ],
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
    }),
    { name: 'intention-store' },
  ),
)
