# ScriptMan: Product Requirements Document

| | |
|---|---|
| **Product** | ScriptMan |
| **Type** | Web app (teleprompter) |
| **Status** | Draft |
| **Last updated** | 2026-12-24 |

---

## 1. Overview

ScriptMan is a browser-based teleprompter for people who record videos, such as YouTube videos, Reels and Shorts. Users upload or paste a script and read it on screen while recording.

Users choose between two scrolling modes:

1. **Auto scroll:** the script scrolls at a fixed speed that the user sets.
2. **Voice scroll:** the app listens through the microphone, highlights the words the user has already said, and scrolls automatically to keep the current line in view.

## 2. Problem

Creators who record to camera either memorize scripts, read from a second device, or use fixed-speed teleprompters. Fixed-speed scrolling forces the speaker to match the machine: if they pause, ad-lib or slow down, they lose their place. Existing tools are often native apps, paid, or hard to set up.

ScriptMan should follow the speaker instead of making the speaker follow it.

## 3. Target users

- **Solo creators** recording YouTube videos, Reels, Shorts or TikToks.
- **Educators and course creators** recording lessons.
- **Professionals** recording presentations, product demos or announcements.

They usually record on a laptop or desktop with a webcam, or place a tablet or laptop near the camera.

## 4. Goals and non-goals

### Goals
- Get from opening the app to reading a script in under 1 minute.
- Make voice scroll accurate and quick enough that the speaker never has to look for their place.
- Let users adjust the display to their setup (distance, lighting, screen size).

### Non-goals (for the first version)
- Recording or editing video inside ScriptMan.
- Writing or generating scripts with AI.
- Collaborative or real-time shared editing.
- Native mobile apps.

## 5. Core user flow

1. User opens ScriptMan.
2. User uploads a script file or pastes text.
3. User adjusts settings, or keeps the defaults or their last-used settings.
4. User picks **Auto scroll** or **Voice scroll**.
5. For Voice scroll, the browser asks for microphone permission. The script is shown only after the user allows the microphone.
6. A countdown runs, if enabled.
7. The script scrolls. The user records their video with their own camera app.
8. The user pauses, restarts or exits back to the script.

## 6. Functional requirements

Priorities: **P0** is required for launch, **P1** should be in the first version, **P2** can come later.

### 6.1 Script management

| ID | Requirement | Priority |
|---|---|---|
| S1 | Upload a script as a `.txt` file. | P0 |
| S2 | Paste or type a script directly into an editor. | P0 |
| S3 | Edit a script after uploading. | P0 |
| S4 | Save scripts locally so they are still there after a page reload. | P0 |
| S5 | List, rename and delete saved scripts. | P1 |
| S6 | Show word count and estimated read time for each script. | P1 |

### 6.2 Display settings

Every setting applies immediately in a live preview and is remembered between sessions.

| ID | Setting | Details | Priority |
|---|---|---|---|
| D1 | Font size | Slider; range wide enough to read from a distance. | P0 |
| D2 | Line height | Slider. | P0 |
| D3 | Font family | Choose from a set of readable fonts (Roboto as the default). | P1 |
| D4 | Text color | Separate colors for unread text, read (highlighted) text and the current word. | P1 |
| D5 | Theme | Light and dark presets, at minimum. Dark is the usual choice for teleprompters. | P0 |
| D6 | Scroll speed | Used in auto scroll mode. | P0 |
| D7 | Countdown | On or off, plus length in seconds (for example 3, 5 or 10). | P0 |
| D8 | Reset settings to defaults. | | P1 |

### 6.3 Auto scroll mode

| ID | Requirement | Priority |
|---|---|---|
| A1 | Scroll the script smoothly at the speed set in D6. | P0 |
| A2 | Play and pause with a button and a keyboard shortcut (Space). | P0 |
| A3 | Change speed while scrolling (for example with the Up and Down arrow keys). | P0 |
| A4 | Jump back or forward by scrolling manually, then continue from that position. | P1 |
| A5 | Restart from the top. | P0 |

### 6.4 Voice scroll mode

| ID | Requirement | Priority |
|---|---|---|
| V1 | Ask for microphone permission before the session starts. Do not show the script until permission is granted. | P0 |
| V2 | If permission is denied, explain why the microphone is needed and offer Auto scroll instead. | P0 |
| V3 | Turn the user's speech into text continuously while they read. | P0 |
| V4 | Match spoken words to the script and highlight every word already said. | P0 |
| V5 | Show the current position clearly (for example, the current word or line is emphasized). | P0 |
| V6 | Scroll automatically so the current line stays at a fixed reading position (for example, the upper third of the screen). | P0 |
| V7 | Tolerate ad-libs, filler words ("um", "uh"), small mistakes and skipped words without losing position. | P0 |
| V8 | Recover when the user skips ahead or goes back to re-read a sentence. | P1 |
| V9 | Pause listening and highlighting with a button or shortcut, and resume. | P0 |
| V10 | Show a small indicator that the microphone is active. | P0 |
| V11 | Let the user click a word to move the current position there manually. | P1 |

### 6.5 Reading screen

| ID | Requirement | Priority |
|---|---|---|
| R1 | Full-screen reading view with no distracting controls. Controls appear on hover or tap. | P0 |
| R2 | Keyboard shortcuts for play/pause, speed, restart and exit. | P0 |
| R3 | Mirror (horizontal flip) mode for use with teleprompter glass. | P2 |
| R4 | A fixed marker line showing where to read. | P1 |

## 7. Non-functional requirements

- **Privacy:** Scripts are stored only in the user's browser for the first version. Audio is used only to follow the script and is never stored. If a cloud speech service is used, tell the user before the microphone starts.
- **Latency:** Highlighting should follow speech with a delay of no more than about 500 ms.
- **Performance:** Scrolling is smooth (60 fps) for scripts up to about 10,000 words.
- **Browser support:** Latest Chrome, Edge and Safari on desktop. Voice scroll depends on browser speech recognition support (see section 8). Auto scroll must work in all supported browsers.
- **Accessibility:** All controls work with a keyboard. The default themes meet WCAG AA contrast.
- **Responsive:** Works on laptops and tablets. Phone support is P2.

## 8. Technical notes

- **Stack:** React, TypeScript, Vite and SCSS, organized by feature (for example `features/scripts`, `features/settings`, `features/prompter`, `features/voice`).
- **Speech recognition options:**
  - *Web Speech API (browser built-in):* free and quick to build. Well supported in Chrome and Edge, partly in Safari, not in Firefox. In Chrome, audio is sent to Google's servers.
  - *Cloud speech-to-text API:* more accurate and works in more browsers, but has a cost and needs a backend.
  - *On-device model (for example Whisper in WebAssembly):* private and works offline, but is heavy to download and run.
  - Recommended starting point: Web Speech API, with the speech engine kept behind one interface so it can be swapped later.
- **Matching speech to the script:** Split the script into words, normalized (lowercase, no punctuation). Compare recognized words against a window just ahead of the current position, using fuzzy matching. Move forward only on confident matches. Use interim (not yet final) recognition results so highlighting feels immediate.
- **Storage:** `localStorage` for settings and IndexedDB for scripts.

## 9. Success metrics

- Share of reading sessions that run to the end of the script without the user manually moving position.
- Share of sessions that use Voice scroll versus Auto scroll.
- Number of users who return and start a second session within 7 days.
- Number of reports that voice scroll lost its place.

## 10. Milestones

| Phase | Scope |
|---|---|
| **M1: Basic teleprompter** | Paste and upload `.txt` scripts, local storage, display settings (D1, D2, D5, D6, D7), auto scroll, full-screen reading view. |
| **M2: Voice scroll** | Microphone permission flow, speech recognition, word highlighting, automatic scrolling, recovery from ad-libs. |
| **M3: Polish** | Font family and text color settings, `.docx` and `.md` upload, script list management, keyboard shortcut overlay, click-to-move position. |
| **M4: Later** | Mirror mode, phone layout, accounts and cloud sync, more languages. |

## 11. Open questions

1. Do we need user accounts and cloud sync, or is local-only storage enough at launch?
2. Which languages must voice scroll support at launch? English only?
3. Is it acceptable that voice scroll does not work in Firefox at launch?
4. Should ScriptMan be free, freemium or paid?
5. Should the app ever show the camera preview next to the script, or stay text-only?
