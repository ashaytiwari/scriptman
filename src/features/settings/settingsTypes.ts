export type ScrollMode = 'auto' | 'voice'

export type ReadingTheme = 'dark' | 'light'

export interface TextColors {
  unread: string
  read: string
  current: string
}

export interface Settings {
  // Font size of the reading text, in px (PRD D1)
  fontSize: number
  // Unitless line height of the reading text (PRD D2)
  lineHeight: number
  // Reading text font family (PRD D3)
  fontFamily: string
  // Reading text colors (PRD D4)
  textColors: TextColors
  // Reading screen theme (PRD D5)
  theme: ReadingTheme
  // Auto scroll speed level, 1 (slowest) to 10 (fastest) (PRD D6)
  scrollSpeed: number
  // Countdown before scrolling starts (PRD D7)
  countdownEnabled: boolean
  countdownSeconds: number
  // Last used scroll mode
  scrollMode: ScrollMode
}
