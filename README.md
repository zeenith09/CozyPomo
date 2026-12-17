# StudyBuddy

A cozy Pomodoro timer with a pixel "cam". Runs in the browser (`pnpm dev`) or as an always-on-top, transparent desktop window on Linux (`pnpm desktop`).

## Getting started on Ubuntu / Linux

1. **Install the tools** (once):
   - `git`: `sudo apt install git`
   - Node.js 22 LTS. The easiest way is [nvm](https://github.com/nvm-sh/nvm), then run `nvm install 22`.
   - pnpm: `npm install -g pnpm`, or follow [pnpm.io/installation](https://pnpm.io/installation).
2. **Download the project:**
   ```bash
   git clone https://github.com/zeenith09/StudyBuddy.git
   cd StudyBuddy
   ```
3. **Install the dependencies:**
   ```bash
   pnpm install
   ```
4. **Run it** using one of these options:
   - **Desktop window (always on top):** `pnpm desktop`
   - **Browser:** `pnpm dev`, then open the address it prints (usually http://localhost:5173)
5. **Optional: add a double-click icon** (run from the project folder):
   ```bash
   bash scripts/install-launcher.sh
   ```
   This adds **Study Buddy** to your app menu and Desktop, then opens the app. Later, double-click the Desktop icon to open it again.

   **If double-clicking shows the file's text instead of opening the app:** right-click the icon, choose **Allow Launching** (or **Run as a Program**), then double-click again. If that option is missing, open the file manager's preferences and set **Executable Text Files** to **Run them**.

   **To pin it to the dock:** open the app once, right-click its icon in the dock, and choose **Pin to Dock** (or **Add to Favorites**). If an older gray settings-gear icon is already pinned, right-click it and choose **Unpin** first, then pin the running Study Buddy window.

The launcher looks for nvm in `~/.nvm` and pnpm in `~/.local/share/pnpm`. If you installed them somewhere else, edit the `PATH` lines in `scripts/launch-desktop.sh`. Re-run the install script if you move the project folder.

## Saved art

Images you add in the desktop app are copied to `~/.config/study-buddy/custom-art/`, so they're still there after you restart. "Remove added art" in Settings deletes that folder's contents. In the browser (`pnpm dev`), added art is kept only until you reload the page.

## Uninstall

1. Close the app, then remove the launcher icons:
   ```bash
   rm ~/.local/share/applications/study-buddy.desktop
   rm ~/Desktop/study-buddy.desktop
   ```
   If your Desktop folder has a different name (for example, `~/Escritorio`), run `xdg-user-dir DESKTOP` to find it.
2. If the app is pinned to the dock, right-click its icon and choose **Unpin** (or **Remove from Favorites**).
3. Optional: delete your saved art and settings:
   ```bash
   rm -rf ~/.config/study-buddy
   rm -f ~/.cache/study-buddy-launch.log
   ```
   This permanently deletes any art you added.
4. Optional: delete the project folder itself, for example `rm -rf ~/Desktop/Projects/StudyBuddy`.

## Desktop bridge (`electron/preload.cjs`)

The preload script exposes `window.desktop` to the renderer. The renderer never touches Node or the file system directly.

- `resize(delta)` – grows or shrinks the window
- `close()` – closes the window
- `art.list()` – lists saved custom art
- `art.save(name, bytes)` – saves an image into `custom-art/`
- `art.remove(id)` – deletes one saved image
- `art.clear()` – deletes all saved custom art

`src/lib/artStorage.ts` uses the `art.*` methods when `window.desktop` exists, and falls back to in-memory storage in the browser.

## Structure

- `src/lib/` – constants, types, palettes, cam list and pure logic (timer, preferences, theme)
- `src/hooks/` – stateful logic (`useTimer`, `useCamGallery`, `usePreferences`, ...)
- `src/components/` – UI, grouped by area (`ui`, `cam`, `timer`, `settings`, `layout`); every component has its own folder (e.g. `settings/SettingsDialog/SettingsDialog.tsx` + `SettingsDialog.css`), and the CSS only styles that component, so style bugs are easy to trace
- `src/styles/` – Tailwind entry and global base styles
- `electron/` – desktop shell (always-on-top, transparent, frameless)
- `public/cams/<id>/` – one folder per cam with `background.svg` and `sprite.svg`

## Swapping in your own art

Replace `background.svg` / `sprite.svg` inside a cam's folder (any image format works; if the file name changes, update it in `src/lib/cams.ts`). To add a cam, create a new folder and add a `defineCam({...})` entry in `src/lib/cams.ts`. Where the character sits in the scene is `CAM_SLOT` in `src/lib/constants.ts`.
