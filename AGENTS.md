# AGENTS.md

Instructions for AI coding agents and developers working on ScriptMan.

## Project

ScriptMan is a browser-based teleprompter. Users upload or paste a script and read it while recording videos, using either auto scroll or voice scroll (the script follows the speaker's voice and highlights words already said).

- Product requirements: [PRD.md](PRD.md)
- Visual design, tokens and components: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)

Read both before building a feature. Refer to requirement IDs from the PRD (for example `V4`) in commits and pull requests.

## Stack

- React 19 and TypeScript
- Vite
- SCSS (Sass), with CSS Modules (`*.module.scss`) for component styles
- oxlint for linting
- **Zustand** for app state. User settings use Zustand's `persist` middleware, which saves them to `localStorage` (`src/features/settings/useSettingsStore.ts`).
- **Dexie** for storing scripts in IndexedDB (`src/features/scripts/scriptsDb.ts`). Components read scripts with the `useScripts` and `useScript` hooks, which update automatically when the data changes. Writes go through `src/features/scripts/scriptsRepository.ts`.

Don't store scripts in Zustand or `localStorage`, and don't store settings in IndexedDB. When the Dexie schema changes, add a new `version()` instead of editing an existing one. When the shape of saved settings changes, increase the store's `version` and add a `migrate` function.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run oxlint |

Run `npm run build` and `npm run lint` before finishing any change. Both must pass.

## Folder structure

The code is organized **by feature, not by file type**. Each feature keeps its components, styles, hooks and helpers together.

```
src/
  main.tsx              entry point
  app/                  root App component
  features/
    <feature-name>/     e.g. scripts, settings, prompter, voice
    scripts/            script storage (Dexie database, repository, hooks)
    settings/           settings store, types and defaults
  styles/               global styles and design tokens
    _fonts.scss
    _theme.scss
    global.scss
  assets/
    fonts/              Roboto font files
```

- Put new code in `src/features/<feature-name>/`.
- Don't create top-level `components/`, `hooks/` or `utils/` folders.
- Only app-wide code goes outside `features/`: the root app (`src/app`), global styles (`src/styles`) and shared files (`src/assets`).

## Styling

- Follow [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).
- Use the design tokens through CSS custom properties, for example `var(--color-primary)`. Don't write raw hex colors or pixel spacing in component styles. If a token is missing, add it to `src/styles` and to the design system first.
- Use Sass variables only for build-time values, such as breakpoints in media queries.
- Put each component's styles in a `.module.scss` file next to the component.

---

# React coding style guidelines

To keep the codebase consistent, follow these patterns when writing React components and pages.

## 1. Sub-render helper functions

- Avoid writing large or deeply nested JSX directly inside the main `return` statement.
- Instead, break the UI into self-contained helper functions whose names start with `render`, for example `renderEmailControl()`, `renderSectionHeader()` or `renderDontHaveAnAccountSection()`.
- The main `return` statement should be short and only declare the overall wrapper layout.

## 2. Extracting element attributes

- Don't pass a long list of props or attributes inline on a JSX element.
- Instead, define an attributes object (for example `const emailControlAttributes = { ... }`) and spread it on the element (for example `<FormInputControl {...emailControlAttributes} />`).

## 3. Blank line formatting

- Keep one blank line between consecutive helper function declarations.
- Inside helper functions:
  - Add an empty line at the very start of the function body.
  - Add an empty line right before the `return` statement.
  - Add an empty line right after the `return` statement, before the closing `}`.
- In the main JSX tree:
  - Add an empty line before and after nested block wrappers, for example inside form elements or container `div`s.
  - Add an empty line between consecutive sub-render helper calls.
- Separate the component definition and the `export default` with one blank line.

## 4. Import groups and spacing

- Group imports into these categories, in this order:
  1. Third-party packages (for example `react`, `lucide-react`)
  2. Modules from elsewhere in the app (for example another feature, or `src/styles`)
  3. Local modules from the same folder (for example `./utilities`)
  4. Styles and CSS Modules (for example `./ScriptCard.module.scss`)
- Separate each group with exactly one blank line.
- There is no `@/` path alias set up yet, so use relative paths for group 2 until one is added.

## Example

A component that follows all four rules:

```tsx
import { useState } from 'react'
import { Trash2 } from 'lucide-react'

import { Button } from '../../shared/Button'

import { formatReadTime } from './utilities'

import styles from './ScriptCard.module.scss'

interface ScriptCardProps {
  title: string
  wordCount: number
  onOpen: () => void
  onDelete: () => void
}

function ScriptCard({ title, wordCount, onOpen, onDelete }: ScriptCardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function renderTitle() {

    const titleAttributes = {
      className: styles.title,
      title,
    }

    return <h3 {...titleAttributes}>{title}</h3>

  }

  function renderMetadata() {

    const readTime = formatReadTime(wordCount)

    return (
      <p className={styles.metadata}>
        {wordCount} words · {readTime}
      </p>
    )

  }

  function renderDeleteButton() {

    const deleteButtonAttributes = {
      variant: 'ghost' as const,
      'aria-label': `Delete ${title}`,
      'aria-expanded': isMenuOpen,
      onClick: () => {
        setIsMenuOpen(false)
        onDelete()
      },
    }

    return (
      <Button {...deleteButtonAttributes}>
        <Trash2 size={20} />
      </Button>
    )

  }

  return (
    <article className={styles.card} onClick={onOpen}>

      <div className={styles.header}>

        {renderTitle()}

        {renderDeleteButton()}

      </div>

      {renderMetadata()}

    </article>
  )
}

export default ScriptCard
```

`lucide-react` and the `Button` component in the example are for illustration. They aren't in the project yet.
