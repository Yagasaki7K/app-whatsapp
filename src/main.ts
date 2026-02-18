import { app, BrowserWindow, shell } from "electrobun";

const DESKTOP_WHATSAPP_USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

const WHATSAPP_WEB_URL = "https://web.whatsapp.com";
const GOOGLE_SANITY_URL = "https://www.google.com";
const START_URL = process.env.WHATSAPP_START_URL?.trim() || WHATSAPP_WEB_URL;

let mainWindow: BrowserWindow | null = null;

if (process.platform === "linux") {
  app.disableHardwareAcceleration();
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 960,
    minHeight: 640,
    title: "WhatsApp",
    show: false,
    webPreferences: {
      preload: new URL("./preload.ts", import.meta.url).pathname,
      sandbox: true,
      contextIsolation: true,
      webSecurity: true,
      nodeIntegration: false,
      devTools: true,
    },
  });

  mainWindow.webContents.setUserAgent(DESKTOP_WHATSAPP_USER_AGENT);

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    void shell.openExternal(url);
    return { action: "deny" };
  });

  mainWindow.once("ready-to-show", () => {
    mainWindow?.show();
  });

  mainWindow.webContents.on("did-fail-load", (_event, code, description, validatedURL) => {
    console.error("did-fail-load", { code, description, validatedURL });
  });

  mainWindow.webContents.on("render-process-gone", (_event, details) => {
    console.error("render-process-gone", details);
  });

  mainWindow
    .loadURL(START_URL, {
      userAgent: DESKTOP_WHATSAPP_USER_AGENT,
    })
    .catch((error) => {
      console.error(`Failed to load ${START_URL}`, error);
    });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

app.on("ready", () => {
  createMainWindow();
});

app.on("activate", () => {
  if (!mainWindow) {
    createMainWindow();
  }
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

console.info(
  [
    `App start URL: ${START_URL}`,
    `WhatsApp URL: ${WHATSAPP_WEB_URL}`,
    `Sanity URL (set WHATSAPP_START_URL to use): ${GOOGLE_SANITY_URL}`,
  ].join(" | "),
);
