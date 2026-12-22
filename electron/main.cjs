const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("node:path");
const fs = require("node:fs/promises");
const fsSync = require("node:fs");
const crypto = require("node:crypto");
const { pathToFileURL } = require("node:url");

// Sets the user-data folder name (~/.config/cozypomo) instead of the package name.
app.setName("cozypomo");

// One-time copy of the old `study-buddy` folder (settings, localStorage, custom art).
// Chromium may create the new folder before this runs, so a marker file records that the copy happened.
function migrateLegacyData() {
  const oldDir = path.join(app.getPath("appData"), "study-buddy");
  const newDir = app.getPath("userData");
  const marker = path.join(newDir, ".migrated-from-study-buddy");
  if (fsSync.existsSync(marker) || !fsSync.existsSync(oldDir)) return;
  fsSync.cpSync(oldDir, newDir, {
    recursive: true,
    force: true,
    filter: (src) => !path.basename(src).startsWith("Singleton"),
  });
  fsSync.writeFileSync(marker, "");
}
migrateLegacyData();

// Software rendering: transparent windows need a GL context, and this avoids GPU failures on some Ubuntu setups.
app.commandLine.appendSwitch("use-gl", "angle");
app.commandLine.appendSwitch("use-angle", "swiftshader");
app.commandLine.appendSwitch("enable-unsafe-swiftshader");
// The zygote fork server makes the network and GPU helper processes crash at random on startup (Chromium "GPU process isn't usable").
// Launching them directly avoids this; --no-sandbox is already required here.
app.commandLine.appendSwitch("no-zygote");

const BASE_W = 430;
const BASE_H = 680;
let scale = 0.7;

// Added art is kept as plain image files in the user-data folder so it survives restarts.
// File names look like `<timestamp>-<random>-<original name>`; the timestamp keeps them in the order they were added.
const IMAGE_FILE = /\.(png|jpe?g|gif|webp|svg|bmp)$/i;
const artDir = () => path.join(app.getPath("userData"), "custom-art");

function toArt(fileName) {
  return {
    id: fileName,
    name: fileName.replace(/^\d+-[0-9a-f]{8}-/, ""),
    url: pathToFileURL(path.join(artDir(), fileName)).href,
  };
}

async function listArt() {
  await fs.mkdir(artDir(), { recursive: true });
  const names = (await fs.readdir(artDir())).filter((name) => IMAGE_FILE.test(name)).sort();
  return names.map(toArt);
}

// `id` comes from the renderer, so only its base name is used to stay inside the art folder.
const artPath = (id) => path.join(artDir(), path.basename(String(id)));

ipcMain.handle("art:list", listArt);
ipcMain.handle("art:save", async (_e, name, bytes) => {
  const safeName = path.basename(String(name)).replace(/[^\w.-]+/g, "_");
  if (!IMAGE_FILE.test(safeName)) throw new Error("Not an image file");
  await fs.mkdir(artDir(), { recursive: true });
  const fileName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}-${safeName}`;
  await fs.writeFile(artPath(fileName), Buffer.from(bytes));
  return toArt(fileName);
});
ipcMain.handle("art:remove", (_e, id) => fs.rm(artPath(id), { force: true }));
ipcMain.handle("art:clear", () => fs.rm(artDir(), { recursive: true, force: true }));

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: Math.round(BASE_W * scale),
    height: Math.round(BASE_H * scale),
    title: "CozyPomo",
    icon: path.join(__dirname, "../dist-desktop/cams/bunny/bunny0.png"),
    autoHideMenuBar: true,
    frame: false,
    transparent: true,
    backgroundColor: "#00000000",
    hasShadow: false,
    alwaysOnTop: true,
    webPreferences: { contextIsolation: true, preload: path.join(__dirname, "preload.cjs") },
  });
  // 'screen-saver' level keeps the window above other windows on X11.
  win.setAlwaysOnTop(true, "screen-saver");

  // Frameless transparent windows can't be edge-resized on Linux, so the UI sends size steps.
  ipcMain.on("resize", (_e, delta) => {
    scale = Math.min(1.5, Math.max(0.4, scale + delta));
    win.setResizable(true);
    win.setSize(Math.round(BASE_W * scale), Math.round(BASE_H * scale));
  });
  ipcMain.on("close", () => win.close());
  win.loadFile(path.join(__dirname, "../dist-desktop/index.html"), { hash: "desktop" });
});
app.on("window-all-closed", () => app.quit());
