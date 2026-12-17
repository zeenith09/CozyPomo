const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("desktop", {
  resize: (delta) => ipcRenderer.send("resize", delta),
  close: () => ipcRenderer.send("close"),
  art: {
    list: () => ipcRenderer.invoke("art:list"),
    save: (name, bytes) => ipcRenderer.invoke("art:save", name, bytes),
    remove: (id) => ipcRenderer.invoke("art:remove", id),
    clear: () => ipcRenderer.invoke("art:clear"),
  },
});
