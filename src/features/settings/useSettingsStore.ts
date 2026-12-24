import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import { defaultSettings, themeTextColors } from './settingsDefaults'
import type { ReadingTheme, Settings, TextColors } from './settingsTypes'

interface SettingsActions {
  updateSettings: (changes: Partial<Settings>) => void
  updateTextColors: (changes: Partial<TextColors>) => void
  // Switches theme and resets the text colors to that theme's colors
  setTheme: (theme: ReadingTheme) => void
  resetSettings: () => void
}

export type SettingsStore = Settings & SettingsActions

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      ...defaultSettings,

      updateSettings: (changes) => set(changes),

      updateTextColors: (changes) =>
        set((state) => ({ textColors: { ...state.textColors, ...changes } })),

      setTheme: (theme) => set({ theme, textColors: themeTextColors[theme] }),

      resetSettings: () => set(defaultSettings),
    }),
    {
      name: 'scriptman-settings',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Save only the settings values, not the actions
      partialize: (state): Settings => ({
        fontSize: state.fontSize,
        lineHeight: state.lineHeight,
        fontFamily: state.fontFamily,
        textColors: state.textColors,
        theme: state.theme,
        scrollSpeed: state.scrollSpeed,
        countdownEnabled: state.countdownEnabled,
        countdownSeconds: state.countdownSeconds,
        scrollMode: state.scrollMode,
      }),
    },
  ),
)
