# Study Buddy

React + Vite + Tailwind CSS v4 Pomodoro timer, shipped as an always-on-top Electron window on Linux (Ubuntu). It also runs in the browser with `pnpm dev`.

## Commands

- `pnpm dev` - Vite dev server for the browser
- `pnpm build` / `pnpm build:desktop` - production build into `dist-desktop/`
- `pnpm desktop` - build, then launch the Electron window
- `pnpm format` - oxfmt
- `scripts/install-launcher.sh` - adds the app-menu and Desktop launcher

## Project Structure

- `src/main.tsx` - React entrypoint; imports `src/styles/index.css` and mounts `src/App.tsx` into `#root`
- `src/App.tsx` - top-level composition
- `src/components/` - one folder per component (`ui`, `cam`, `timer`, `settings`, `layout`). Each folder holds the `.tsx` and a `.css` that styles only that component
- `src/hooks/` - stateful logic (`useTimer`, `useCamGallery`, `usePreferences`, ...)
- `src/lib/` - constants, types, pure logic, and `artStorage.ts` (disk storage in Electron, memory in the browser)
- `src/styles/` - Tailwind entry (`tailwind.css`), global base styles, and the root stylesheet
- `electron/main.cjs` - Electron main process: window, scaling, and custom-art IPC
- `electron/preload.cjs` - exposes `window.desktop` to the renderer
- `public/cams/<id>/` - one folder per cam with `background.svg` and its animation frames (listed in `src/lib/cams.ts`)
- `scripts/` - desktop launcher scripts
- `vite.config.ts` - React, Tailwind v4 plugin, and the `@` alias for `src`

## Dependencies

- Runtime: React 19 and React DOM 19
- Styling: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
- Build tooling: Vite 8, TypeScript 5.7, and `@vitejs/plugin-react`
- Desktop: Electron
- Formatting: oxfmt

## Styling

This project uses **Tailwind CSS v4**. Each component's `.css` file starts with `@reference "<relative path to src/styles/tailwind.css>";` and uses `@apply` for Tailwind utilities. Global element styles, such as resets and defaults for `body`, headings, `button`, or `input`, go inside `@layer base { ... }` in `src/styles/base.css`, so utility classes on those elements still apply. Tailwind's Preflight already applies `box-sizing: border-box`, removes default margins, and sets `font: inherit` on form controls, so do not repeat those rules.

## Code quality

- Use double quotes for strings containing apostrophes (`"We're here to help"`), or escape them in single-quoted strings. An unescaped apostrophe in a single-quoted string breaks the build.
- Ensure JSX tags are closed and braces are balanced.
- Components use named exports, one component per file.
- Constants live in `src/lib/`; reusable stateful logic lives in `src/hooks/`.
