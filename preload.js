const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("gptClient", {
  loadSettings: () => ipcRenderer.invoke("settings:load"),
  saveSettings: (data) => ipcRenderer.invoke("settings:save", data)
});
