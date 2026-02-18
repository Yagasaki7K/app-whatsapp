import { app, BrowserWindow, shell } from "electrobun";

const DESKTOP_WHATSAPP_USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

const WHATSAPP_WEB_URL = "https://web.whatsapp.com";

let mainWindow: BrowserWindow | null = null;

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    title: "WhatsApp",
    webPreferences: {
      preload: new URL("./preload.ts", import.meta.url).pathname,
    },
  });

  mainWindow.webContents.setUserAgent(DESKTOP_WHATSAPP_USER_AGENT);

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    void shell.openExternal(url);
    return { action: "deny" };
  });

  mainWindow.loadURL(WHATSAPP_WEB_URL, {
    userAgent: DESKTOP_WHATSAPP_USER_AGENT,
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createMainWindow();

  app.on("activate", () => {
    if (!mainWindow) {
      createMainWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
