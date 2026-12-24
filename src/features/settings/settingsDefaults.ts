import type { ReadingTheme, Settings, TextColors } from './settingsTypes'

// Reading screen theme colors, from DESIGN_SYSTEM.md section 2.4
export const themeTextColors: Record<ReadingTheme, TextColors> = {
  dark: {
    unread: '#F5F2EB',
    read: '#8A847C',
    current: '#FF6B35',
  },
  light: {
    unread: '#252525',
    read: '#6B6560',
    current: '#252525',
  },
}

// Allowed ranges, from DESIGN_SYSTEM.md section 3.3
export const settingsLimits = {
  fontSize: { min: 24, max: 120, step: 2 },
  lineHeight: { min: 1.2, max: 2.5, step: 0.1 },
  scrollSpeed: { min: 1, max: 10, step: 1 },
  countdownSeconds: [3, 5, 10],
} as const

export const defaultSettings: Settings = {
  fontSize: 48,
  lineHeight: 1.5,
  fontFamily: 'Roboto',
  textColors: themeTextColors.dark,
  theme: 'dark',
  scrollSpeed: 4,
  countdownEnabled: true,
  countdownSeconds: 3,
  scrollMode: 'auto',
}
