const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

function createWindow() {
  const win = new BrowserWindow({
    width: 1180, height: 760, minWidth: 850, minHeight: 600,
    backgroundColor: "#090e1b",
    title: "GPT CLIENT FREE",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.loadFile("index.html");
}
app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });

const configPath = () => path.join(app.getPath("userData"), "settings.json");
ipcMain.handle("settings:load", () => {
  try { return JSON.parse(fs.readFileSync(configPath(), "utf8")); } catch { return {}; }
});
ipcMain.handle("settings:save", (_event, data) => {
  fs.writeFileSync(configPath(), JSON.stringify(data, null, 2));
  return true;
});
