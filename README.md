# CozyPomo 𐔌՞ ܸ. .՞𐦯⊹ ࣪ ˖ ໒꒱~

𓂃⋆.𐙚 A cozy Pomodoro timer with a pixel camera called "cam" (˶˃ ᵕ ˂˶) .ᐟ.ᐟ𖹭 Runs in the browser (`pnpm dev`) or as an always-on-top, transparent desktop window on Linux and Windows (`pnpm desktop`) ₊˚⊹ ɞ

<table align="center">
  <tr>
    <td align="center" width="16%"><img src="public/cams/berry/blueberries.png" alt="Blueberries" height="120" /></td>
    <td align="center" width="16%"><img src="public/cams/bunny/bunny0.png" alt="CozyPomo bunny" height="120" /></td>
    <td align="center" width="16%"><img src="public/cams/bow/bow1.png" alt="Bow" height="120" /></td>
    <td align="center" width="16%"><img src="public/cams/bunny/bunny6.png" alt="Bunny" height="120" /></td>
    <td align="center" width="16%"><img src="public/cams/chick/chick3.png" alt="Chick" height="120" /></td>
  </tr>
</table>

<p align="center">
  ˚.🎀༘⋆ ꒷ 🍰 . 𖦹˙—.🍥⋆.𖥔 ݁ ˖ִ🛸˖°.་༘🌷.⋆.˚🍮🥄 ˚₊‧✮🎧✮˚.⋆ೃ࿔˚˖𓍢ִ໋🦢˚𓏲 ๋࣭ ࣪ ˖🎐ִֶָ𓂃 ࣪˖ ִֶָ🐇་ᶻ 𝗓 𐰁 .ᐟ—𝄞⨾💿✮˚.⋆ ׂ 𓈒 🥞 ／ ⋆ ۪
</p>

<p align="center">
  <a href="https://github.com/zeenith09/CozyPomo/"><img src="https://img.shields.io/github/stars/zeenith09/CozyPomo?style=for-the-badge&label=%E2%99%A1%20Star%20this%20repo!%20%E2%99%A1&color=ffb6d5&labelColor=ff8fbf" alt="Star this repo" /></a>
  <a href="https://github.com/zeenith09/CozyPomo/releases"><img src="https://img.shields.io/github/v/release/zeenith09/CozyPomo?style=for-the-badge&label=%E2%99%A1%20release%20%E2%99%A1&color=ffd6e8&labelColor=ff8fbf" alt="Latest release" /></a>
</p>

## Download ꒰ ˶• ༝ •˶꒱ ✧

Grab the latest build from the [Releases page](https://github.com/zeenith09/CozyPomo/releases):

- **CozyPomo AppImage:** download, make it executable (right-click → Properties → Allow executing as a program), then double-click. No install needed.
- **CozyPomo .deb:** `sudo apt install ./cozypomo_1.0.0_amd64.deb`
  P/S: Some Linux version may need proper installation before the AppImage will run. For instance, Ubuntu 24.04 might need `sudo apt install libfuse2t64`.
- **CozyPomo for Windows (.exe):** download `CozyPomo 1.0.0.exe` from the release's Assets list, then double-click it. No install needed. If Windows shows "Windows protected your PC," click **More info → Run anyway**.

## Getting started on Windows ֺּׅ𓏽⑅（˶•̀ ᎑-˶）✧

Grab the latest version in Release, locate `CozyPomo 1.0.0.exe`! If you're here, please ensure you're on `feat/windows` branch~
1. Install [Node.js 22 LTS](https://nodejs.org/) and pnpm (`npm install -g pnpm`). Open a new PowerShell window afterwards so the PATH updates.
2. Clone the repo and install dependencies (`git clone ...`, then `pnpm install`). If PowerShell says running scripts is disabled, use `pnpm.cmd install`, or run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once.
3. Run the window with `pnpm desktop`, or build a portable app with `pnpm dist:win`. The `.exe` appears in `release\` and runs without installing. The build needs about 1 GB of free disk space.

**Before running on Windows, please double check and have these deleted from [package.json](/C:/Users/zeeni/CozyPomo/package.json) first:**
- The `"pnpm": { "onlyBuiltDependencies": [...] }` block. pnpm 11 and newer ignore it, and the warning shows up on every install. The build permissions now live in `pnpm-workspace.yaml` under `allowBuilds`, which pnpm reads.

## Getting started on Ubuntu / Linux ദ്ദി(˵ •̀ ᴗ - ˵ )✧ೀ

If you're here, please ensure you're on `main` branch~
1. **Install the tools** (once):
   - `git`: `sudo apt install git`
   - Node.js 22 LTS. The easiest way is [nvm](https://github.com/nvm-sh/nvm), then run `nvm install 22`.
   - pnpm: `npm install -g pnpm`, or follow [pnpm.io/installation](https://pnpm.io/installation).
2. **Download the project:**
   ```bash
   git clone https://github.com/zeenith09/CozyPomo.git
   cd CozyPomo
   ```
3. **Install the dependencies:**
   ```bash
   pnpm install
   ```
4. **Run it** using one of these options:
   - **Desktop window (always on top):** `pnpm desktop`
   - **Browser (for trying it out):** `pnpm dev`, then open the address it prints (usually http://localhost:5173)
5. **Optional: add a double-click icon** (run from the project folder):

   ```bash
   bash scripts/install-launcher.sh
   ```

   This adds **CozyPomo** to your app menu and Desktop, then opens the app. Later, double-click the Desktop icon to open it again.

   **If double-clicking shows the file's text instead of opening the app:** right-click the icon, choose **Allow Launching** (or **Run as a Program**), then double-click again. If that option is missing, open the file manager's preferences and set **Executable Text Files** to **Run them**.

   **To pin it to the dock:** open the app once, right-click its icon in the dock, and choose **Pin to Dock** (or **Add to Favorites**). If an older gray settings-gear icon is already pinned, right-click it and choose **Unpin** first, then pin the running CozyPomo window.

The launcher looks for nvm in `~/.nvm` and pnpm in `~/.local/share/pnpm`. If you installed them somewhere else, edit the `PATH` lines in `scripts/launch-desktop.sh`. Re-run the install script if you move the project folder.

## Using CozyPomo ꉂ(˵˃ ᗜ ˂˵)𖹭

- **Pomodoro timer:** focus for 25 minutes, take a 5-minute break, and repeat for 4 cycles. The last break is 10 minutes. Open **Settings** to change these times.
- **Cam:** the camera on the screen. Use the **<** and **>** buttons to switch between cams.
- **Add art:** on any cam, click **Add art** to add your own image. On an image you added, click **…** to **Remove this art** or **Add another art**.
- **Settings:** drag the header to move the Settings window with the app.

## Saved art ✧

Images you add in the desktop app are copied to `~/.config/cozypomo/custom-art/`, so they're still there after you restart. "Remove all added art" in Settings deletes that folder's contents. In the browser (`pnpm dev`), added art is kept only until you reload the page.

## Uninstall (sorry to see you go) ╥﹏╥

1. Close the app, then remove the launcher icons:
   ```bash
   rm ~/.local/share/applications/cozypomo.desktop
   rm ~/Desktop/cozypomo.desktop
   ```
   If your Desktop folder has a different name (for example, `~/Escritorio`), run `xdg-user-dir DESKTOP` to find it.
2. If the app is pinned to the dock, right-click its icon and choose **Unpin** (or **Remove from Favorites**).
3. Optional: delete your saved art and settings:
   ```bash
   rm -rf ~/.config/cozypomo
   rm -f ~/.cache/cozypomo-launch.log
   ```
   This permanently deletes any art you added. If you used the old Study Buddy version, also delete `~/.config/study-buddy`.
4. Optional: delete the project folder itself, for example `rm -rf ~/Desktop/Projects/StudyBuddy`.

## For developers ୨•୧⋆｡˚

### Desktop bridge (`electron/preload.cjs`)

The preload script exposes `window.desktop` to the renderer. The renderer never touches Node or the file system directly.

- `resize(delta)` – grows or shrinks the window
- `close()` – closes the window
- `art.list()` – lists saved custom art
- `art.save(name, bytes)` – saves an image into `custom-art/`
- `art.remove(id)` – deletes one saved image
- `art.clear()` – deletes all saved custom art

`src/lib/artStorage.ts` uses the `art.*` methods when `window.desktop` exists, and falls back to in-memory storage in the browser.

### Structure

- `src/lib/` – constants, types, palettes, cam list and pure logic (timer, preferences, theme)
- `src/hooks/` – stateful logic (`useTimer`, `useCamGallery`, `usePreferences`, ...)
- `src/components/` – UI, grouped by area (`ui`, `cam`, `timer`, `settings`, `layout`); every component has its own folder (e.g. `settings/SettingsDialog/SettingsDialog.tsx` + `SettingsDialog.css`), and the CSS only styles that component, so style bugs are easy to trace
- `src/styles/` – Tailwind entry and global base styles
- `electron/` – desktop shell (always-on-top, transparent, frameless)
- `public/cams/<id>/` – one folder per cam with `background.svg` and its animation frames (listed in `frames`)

### Customizing cams and art

Replace `background.svg` inside a cam's folder and its frame images (any image format works; if a file name changes, update it in `src/lib/cams.ts`). For animation, list the frames in `frames`, then set `order` (frame indices in play order, looping) and optionally `holdMs` (per-frame hold time in ms, keyed by frame index). Every cam sets `frameIntervalMs`, the hold time for frames not in `holdMs`, so each cam can have its own speed. The chick cam uses `order: [0, 1, 0, 1, 0, 1, 0, 1, 2, 0, 1]` and `holdMs: { 2: 1000 }`, so frame 3 appears now and then and stays for a full second. The character floats gently up and down. The app icon (launcher, window, and browser tab) is `public/cams/bunny/bunny0.png`. The Windows `.exe` icon is `build/icon.png`, a square version of the bunny; Windows shows a non-square image off-center, so regenerate it square if the bunny art changes. To add a cam, create a new folder and add a `defineCam({...})` entry in `src/lib/cams.ts`. Where the character sits in the scene is `CAM_SLOT` in `src/lib/constants.ts`.

## License

MIT. See [LICENSE](LICENSE).
