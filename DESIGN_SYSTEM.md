# ScriptMan Design System

| | |
|---|---|
| **Status** | Draft |
| **Last updated** | 2026-12-24 |
| **Related** | [PRD.md](PRD.md) |

This document defines the visual language and UI components of ScriptMan. Use it when designing screens or writing styles.

**Implemented** means the token is already in `src/styles`. **Proposed** means it is defined here but not yet in code.

---

## 1. Principles

1. **The script comes first.** On the reading screen, the text is the only thing that matters. Controls are hidden or dimmed until needed.
2. **Readable from a distance.** People read the script from 1 to 2 meters away while looking near a camera. Use large sizes, strong contrast and generous line height.
3. **Calm and warm.** The app interface uses warm neutral colors with one orange accent. Orange is for actions and the current position, never for decoration.
4. **No surprises while recording.** Nothing should flash, jump or pop up during a reading session unless the user caused it.
5. **Keyboard first.** Every action has a visible focus state and, on the reading screen, a shortcut.

---

## 2. Color

### 2.1 Base palette (implemented)

These are defined in `src/styles/_theme.scss` as Sass variables (`$color-*`) and CSS custom properties (`--color-*`).

| Token | Hex | Use |
|---|---|---|
| `--color-bg` | `#F5F2EB` | Main page background |
| `--color-text` | `#252525` | Primary text, icons |
| `--color-primary` | `#FF6B35` | Primary button background, active states, current word |
| `--color-button-text` | `#252525` | Text on primary buttons |
| `--color-bg-secondary` | `#E8E3D9` | Sidebars, toolbars, secondary buttons, hover backgrounds |
| `--color-border` | `#D6CFC3` | Dividers and card outlines |
| `--color-hover` | `#E95625` | Primary button hover and pressed |
| `--color-card` | `#FFF9F3` | Cards, modals, inputs, popovers |

### 2.2 Additional tokens (proposed)

The base palette has no muted text, no input border strong enough for accessibility, no accessible orange for text, and no status colors. These fill those gaps.

| Token | Hex | Use |
|---|---|---|
| `--color-text-muted` | `#6B6560` | Secondary text, captions, placeholders, word counts |
| `--color-border-strong` | `#8F877B` | Borders of inputs, sliders and toggles (controls that must be visible) |
| `--color-link` | `#C2410C` | Links and orange text on light backgrounds; also the focus ring |
| `--color-primary-soft` | `#FFE3D6` | Selected item background, soft highlight |
| `--color-danger` | `#B3261E` | Delete actions and errors |
| `--color-success` | `#2E7D32` | Success messages, "saved" state |

### 2.3 Contrast rules

Ratios are measured with the WCAG 2.1 formula. AA requires 4.5:1 for normal text, 3:1 for large text (24px and up, or 18.66px bold and up) and 3:1 for control borders and focus rings.

| Foreground | Background | Ratio | Result |
|---|---|---|---|
| Text `#252525` | Background `#F5F2EB` | 13.71 | Passes |
| Text `#252525` | Card `#FFF9F3` | 14.67 | Passes |
| Text `#252525` | Secondary bg `#E8E3D9` | 11.99 | Passes |
| Button text `#252525` | Primary `#FF6B35` | 5.41 | Passes |
| Button text `#252525` | Hover `#E95625` | 4.25 | **Large or bold text only** |
| Primary `#FF6B35` as text | Background `#F5F2EB` | 2.54 | **Fails: never use as text** |
| Border `#D6CFC3` | Background `#F5F2EB` | 1.38 | **Decorative only** |
| Muted text `#6B6560` | Background `#F5F2EB` | 5.14 | Passes |
| Muted text `#6B6560` | Card `#FFF9F3` | 5.50 | Passes |
| Muted text `#6B6560` | Secondary bg `#E8E3D9` | 4.49 | **Just fails: avoid** |
| Strong border `#8F877B` | Background `#F5F2EB` | 3.17 | Passes (controls) |
| Strong border `#8F877B` | Card `#FFF9F3` | 3.39 | Passes (controls) |
| Link `#C2410C` | Background `#F5F2EB` | 4.63 | Passes |
| Link `#C2410C` | Card `#FFF9F3` | 4.96 | Passes |
| Danger `#B3261E` | Card `#FFF9F3` | 6.26 | Passes |
| Success `#2E7D32` | Card `#FFF9F3` | 4.91 | Passes |

What this means in practice:

- **Button labels** are SemiBold (600) at 16px or larger. That keeps the hover state readable: at 4.25:1 it is fine for bold labels but not for small regular text.
- **Orange is a background, not a text color.** Use `--color-link` when text needs to look orange.
- **Input borders use `--color-border-strong`.** `--color-border` is only for dividers and card outlines.
- **On `--color-bg-secondary`, use primary text,** not muted text.

### 2.4 Reading screen themes (proposed)

The reading screen has its own themes, separate from the app interface (PRD D4, D5). Dark is the default, because a bright screen next to the camera lights the speaker's face and is tiring to read.

| Role | Dark (default) | Light |
|---|---|---|
| Background | `#141414` | `#F5F2EB` |
| Unread text | `#F5F2EB` (16.48:1) | `#252525` (13.71:1) |
| Read text (already spoken) | `#8A847C` (4.98:1) | `#6B6560` (5.14:1) |
| Current word | `#FF6B35` text (6.50:1) | `#252525` text on `#FFE3D6` highlight (12.56:1) |
| Reading marker | `#FF6B35` | `#FF6B35` |

Users can override the three text colors in settings. When they pick a color that fails 4.5:1 against the background, show a warning but still allow it.

---

## 3. Typography

### 3.1 Font family (implemented)

**Roboto**, self-hosted from `src/assets/fonts` and loaded in `src/styles/_fonts.scss`. The fallback is `system-ui, 'Segoe UI', sans-serif`.

| Weight | Value | Use |
|---|---|---|
| Light | 300 | Optional reading text at very large sizes |
| Regular | 400 | Body text, reading text |
| Medium | 500 | Labels, table headers, navigation |
| SemiBold | 600 | Buttons, section headings |
| Bold | 700 | Page titles, countdown numbers |

For the font family setting (PRD D3), offer a short list of fonts that read well at large sizes. Roboto is the default.

### 3.2 Interface type scale (proposed)

The base size is 16px. Use `rem` in code.

| Token | Size | Line height | Weight | Use |
|---|---|---|---|---|
| `--text-xs` | 12px | 16px | 400 | Badges, keyboard shortcut hints |
| `--text-sm` | 14px | 20px | 400 | Captions, helper text, metadata |
| `--text-md` | 16px | 24px | 400 | Body text, inputs, buttons |
| `--text-lg` | 20px | 28px | 600 | Card titles, section headings |
| `--text-xl` | 24px | 32px | 600 | Panel and modal titles |
| `--text-2xl` | 32px | 40px | 700 | Page titles |
| `--text-display` | 96px | 1 | 700 | Countdown numbers |

### 3.3 Reading text

Reading text is set by the user, so it uses its own ranges instead of the interface scale.

| Setting | Minimum | Maximum | Default | Step |
|---|---|---|---|---|
| Font size | 24px | 120px | 48px | 2px |
| Line height | 1.2 | 2.5 | 1.5 | 0.1 |
| Text width | 40% of screen | 100% of screen | 80% of screen | — |

Reading text is always left-aligned, so the start of each line is in the same place and is easy to find again.

---

## 4. Spacing, size and layout (proposed)

### 4.1 Spacing

Spacing uses a 4px base unit.

| Token | Value | Typical use |
|---|---|---|
| `--space-1` | 4px | Gap between an icon and its label |
| `--space-2` | 8px | Gap inside small controls |
| `--space-3` | 12px | Button padding (vertical), gap between form rows |
| `--space-4` | 16px | Card padding, button padding (horizontal) |
| `--space-6` | 24px | Gap between cards, section spacing |
| `--space-8` | 32px | Page padding on tablet |
| `--space-12` | 48px | Page padding on desktop, large section gaps |

### 4.2 Corner radius

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 4px | Badges, small tags |
| `--radius-md` | 8px | Buttons, inputs, selects |
| `--radius-lg` | 12px | Cards, modals, panels |
| `--radius-full` | 9999px | Toggles, pills, round icon buttons |

### 4.3 Shadows

Keep shadows soft and warm. The interface mostly relies on borders and background colors for depth.

| Token | Value | Use |
|---|---|---|
| `--shadow-sm` | `0 1px 2px rgba(37, 37, 37, 0.06)` | Cards at rest |
| `--shadow-md` | `0 4px 12px rgba(37, 37, 37, 0.08)` | Card hover, dropdowns |
| `--shadow-lg` | `0 12px 32px rgba(37, 37, 37, 0.12)` | Modals |

### 4.4 Breakpoints

The app targets laptops and tablets (PRD section 7). Phone layout is P2.

| Token | Min width | Target |
|---|---|---|
| `$bp-tablet` | 768px | Tablet portrait |
| `$bp-laptop` | 1024px | Tablet landscape, small laptops |
| `$bp-desktop` | 1440px | Desktop |

### 4.5 Layers (z-index)

| Token | Value | Use |
|---|---|---|
| `--z-base` | 0 | Page content |
| `--z-controls` | 100 | Reading screen control bar, reading marker |
| `--z-dropdown` | 200 | Selects, menus |
| `--z-modal` | 300 | Modals and their backdrop |
| `--z-toast` | 400 | Toast messages |
| `--z-countdown` | 500 | Countdown overlay |

### 4.6 Sizes

- The minimum target size for anything clickable is 40 × 40px, and 44 × 44px on touch screens.
- Icons are 16px, 20px (default) or 24px.

---

## 5. Motion (proposed)

| Token | Value | Use |
|---|---|---|
| `--duration-fast` | 120ms | Hover and press states |
| `--duration-base` | 200ms | Showing and hiding controls, dropdowns |
| `--duration-slow` | 300ms | Modals, panels |
| `--ease-out` | `cubic-bezier(0.2, 0, 0, 1)` | Things appearing |
| `--ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Things disappearing |

Rules:

- **Script scrolling is not an animation token.** Auto scroll and voice scroll move the text continuously, with `requestAnimationFrame`, so the motion never starts and stops in steps.
- **Highlighting is instant.** Words change from unread to read with no transition, so the highlight never lags behind speech.
- **Reduced motion:** when `prefers-reduced-motion: reduce` is set, remove interface transitions. Keep script scrolling, since the user asked for it.

---

## 6. Components

Each component lists its variants and states. "Focus" always means the shared focus ring: a 2px `--color-link` outline with 2px offset, shown only for keyboard focus (`:focus-visible`).

### 6.1 Button

| Variant | Background | Text | Border | Use |
|---|---|---|---|---|
| Primary | `--color-primary`, hover `--color-hover` | `--color-button-text` | none | The main action on a screen, such as **Start reading** |
| Secondary | `--color-bg-secondary`, hover `--color-border` | `--color-text` | none | Other actions, such as **Edit** or **Cancel** |
| Ghost | transparent, hover `--color-bg-secondary` | `--color-text` | none | Toolbar actions, low-emphasis actions |
| Danger | `--color-danger` | `#FFFFFF` (6.54:1) | none | Confirming a delete |
| Icon | as Ghost | `--color-text` | none | Icon-only actions. Always needs an `aria-label` and a tooltip. |

- Sizes: **Medium** (40px tall, default) and **Large** (48px tall, for the start button and the reading screen).
- Labels: 16px SemiBold, sentence case.
- States: default, hover, pressed (same as hover), focus, disabled (50% opacity, no hover change), loading (spinner replaces the label, width stays the same).
- Only one primary button per screen or modal.

### 6.2 Text input and textarea

- Background `--color-card`, border 1px `--color-border-strong`, radius `--radius-md`, height 40px.
- Placeholder `--color-text-muted`.
- Focus: border becomes `--color-link` plus the focus ring.
- Error: border `--color-danger`, with an error message below in 14px `--color-danger`.
- **Script editor** is a large textarea using the reading font at 18px with a 1.6 line height, so the script looks close to how it will be read.

### 6.3 Slider

Used for font size, line height and scroll speed (PRD D1, D2, D6).

- Track 4px tall: filled part `--color-primary`, empty part `--color-border-strong`.
- Thumb 20px circle: `--color-card` with a 2px `--color-primary` border.
- Always show the current value next to the label (for example "Font size · 48px").
- The Arrow keys move one step; Page Up and Page Down move ten steps.

### 6.4 Toggle

Used for on/off settings such as countdown (PRD D7).

- Track 40 × 24px, radius full. Off: `--color-border-strong`. On: `--color-primary`.
- Thumb 20px, `--color-card`.
- The label is to the left. Clicking the label switches the toggle.

### 6.5 Segmented control

Used to choose between **Auto scroll** and **Voice scroll**, and between options like countdown length (3, 5, 10 seconds).

- Container `--color-bg-secondary`, radius `--radius-md`, 4px padding.
- Selected segment `--color-card` with `--shadow-sm` and SemiBold text. Unselected segments use Regular text.
- Works as a radio group: Arrow keys move the selection.

### 6.6 Select

- Same look as a text input, with a chevron on the right.
- The dropdown list uses `--color-card`, `--shadow-md` and `--radius-md`. The hovered option uses `--color-bg-secondary`; the selected option uses `--color-primary-soft` and a check mark.

### 6.7 Color picker

Used for the reading screen text colors (PRD D4).

- A row of preset swatches (32px circles) plus a custom color input.
- The selected swatch has a 2px `--color-text` ring.
- Show the contrast warning from section 2.4 below the picker when needed.

### 6.8 Card

Used for saved scripts in the script list.

- Background `--color-card`, border 1px `--color-border`, radius `--radius-lg`, padding `--space-4`, `--shadow-sm`.
- Hover: `--shadow-md`. The whole card is clickable and opens the script.
- Content: title (20px SemiBold, one line, cut off with an ellipsis), the first line of the script (14px muted, two lines maximum), and metadata (word count, read time, last edited) in 12px muted.
- Actions (rename, delete) are in a menu opened by an icon button in the top-right corner.

### 6.9 File upload area

Used for uploading `.txt` scripts (PRD S1).

- Dashed 2px `--color-border-strong` border, radius `--radius-lg`, background `--color-card`.
- While a file is dragged over it: border `--color-primary`, background `--color-primary-soft`.
- Shows the accepted file type and a **Choose file** secondary button.
- When the file type is wrong, show an inline error. Don't use a toast for this.

### 6.10 Modal

- Background `--color-card`, radius `--radius-lg`, `--shadow-lg`, maximum width 480px, padding `--space-6`.
- Backdrop `rgba(37, 37, 37, 0.4)`.
- Title in `--text-xl`. Buttons are at the bottom right, with the primary button last.
- Focus stays inside the modal. Esc closes it. Focus returns to the element that opened it.

### 6.11 Toast

- Bottom center, `--color-text` background with `--color-bg` text, radius `--radius-md`.
- Disappears after 4 seconds; stays while hovered.
- **Never shown on the reading screen.** Anything there that needs attention uses the control bar.

### 6.12 Empty state

Shown when there are no saved scripts.

- Centered: an icon, one heading line ("No scripts yet"), one line of help text, and the primary **New script** button with a secondary **Upload file** button.

---

## 7. Reading screen components

### 7.1 Reading text

- Shows the script as separate words, so each word can be highlighted (PRD V4).
- Uses the user's font, size, line height, width and colors.
- Word states:

| State | Style |
|---|---|
| Unread | Unread text color |
| Read | Read text color, same weight (changing weight would shift the layout) |
| Current | Current word color or highlight (section 2.4), same weight |

- Highlighting must never change the size of a word, so lines never reflow while the user reads.
- With click-to-move (PRD V11), hovering a word shows an underline and a pointer cursor.

### 7.2 Reading marker

- A fixed horizontal guide at the reading position: one third from the top of the screen (PRD R4, V6).
- A 4px wide, 24px tall `--color-primary` bar at the left edge of the text, optionally with a faint full-width line at 15% opacity.
- In voice scroll, the current line stays aligned with the marker.

### 7.3 Control bar

- Fixed to the bottom of the screen, centered. Semi-transparent dark background (`rgba(20, 20, 20, 0.85)`), radius `--radius-full`.
- Contains: play/pause, restart, speed (auto scroll only), mic indicator (voice scroll only), settings, exit.
- Hidden during reading. Appears when the mouse moves or the screen is tapped, and hides again after 2.5 seconds without activity. It stays visible while it has keyboard focus.
- Each button shows its keyboard shortcut in its tooltip.

### 7.4 Microphone indicator

Shows the user that voice scroll is listening (PRD V10).

| State | Look |
|---|---|
| Listening | Mic icon with a `--color-success` dot and a gentle pulse that follows the voice level |
| Paused | Mic icon with a slash, muted gray |
| Error or no permission | Mic icon in `--color-danger` with a short message such as "Mic blocked" |

The pulse uses opacity only, never size changes, so it doesn't draw the eye while reading.

### 7.5 Countdown overlay

Shown before scrolling starts (PRD D7).

- Full screen over the reading view, background at 60% opacity of the reading background.
- A large number in `--text-display` Bold, centered, in the unread text color.
- Each number fades out over 200ms.
- **Esc** or **Space** skips the countdown.

### 7.6 Microphone permission screen

Shown before voice scroll starts (PRD V1, V2).

- A card explaining in one or two sentences why ScriptMan needs the microphone and that audio is not stored.
- A primary **Allow microphone** button that opens the browser's permission prompt.
- If permission is denied: explain how to turn it on in the browser settings and offer a secondary **Use auto scroll instead** button.

---

## 8. Iconography

- Use one outline icon set with a 1.5px or 2px stroke throughout the app (for example Lucide). Don't mix icon sets.
- Icons use `currentColor`, so they follow the text color.
- Icons that are the only content of a button need an `aria-label`.

---

## 9. Accessibility checklist

- Text meets the contrast ratios in section 2.3.
- Every interactive element can be reached and used with a keyboard and shows the focus ring.
- Clickable targets are at least 40 × 40px.
- Color is never the only signal: errors also have text, and the mic indicator also has an icon change.
- Modals keep focus inside and return it on close.
- Respect `prefers-reduced-motion` (section 5).
- The reading text is a real text element, so screen readers and browser zoom work.

---

## 10. Using the system in code

### 10.1 File locations

Global styles stay in `src/styles`. Component styles live in the same feature folder as the component.

```
src/
  styles/
    _fonts.scss        Roboto @font-face rules (implemented)
    _theme.scss        color tokens (implemented)
    _tokens.scss       spacing, radius, shadow, type, motion, z-index (proposed)
    _mixins.scss       breakpoints, focus ring, visually-hidden (proposed)
    global.scss        loads the above, base element styles (implemented)
  features/
    prompter/
      ReadingText.tsx
      ReadingText.module.scss
```

### 10.2 Rules

- **Use CSS custom properties in components** (`var(--color-primary)`, `var(--space-4)`), so reading screen themes and user color settings can change them at runtime.
- **Use Sass variables only for build-time values** such as breakpoints in media queries, which CSS custom properties can't be used in.
- **Never write raw hex values or pixel spacing in component styles.** If a value is missing, add a token here and in `src/styles` first.
- **Use CSS Modules (`*.module.scss`) for component styles,** so class names from different features don't clash. Vite supports them without extra setup.
- **Name components and tokens in plain English** that matches this document.
