# app-whatsapp (Electrobun)

Lightweight desktop wrapper for **WhatsApp Web** using **Electrobun** (Bun + native WebView).

## Project structure

- `src/main.ts`: native/backend process (window creation, URL loading, desktop User-Agent, and WebView hardening).
- `src/preload.ts`: injected WebView script to intercept external links (`target="_blank"`).
- `src/bun/index.ts`: Bun build entrypoint required by Electrobun packaging.
- `src/global.d.ts`: global types for the API exposed on `window`.
- `electrobun.config.ts`: Electrobun entry configuration.

## Prerequisites

- [Bun](https://bun.sh) installed.

## Run now

```bash
bun install
bun run dev
```

## Sanity test (GUI opens)

To confirm the window is opening independently from WhatsApp-specific behavior, run the app with Google as startup URL:

```bash
WHATSAPP_START_URL=https://www.google.com bun run dev
```

If Google opens but WhatsApp does not, the issue is likely specific to remote content behavior (UA/script checks).

## Build executable (Windows priority)

Build **Windows x64** executable (default build target):

```bash
bun run build
# equivalent explicit command
bun run build:windows
```

Build all platforms if needed:

```bash
bun run build:all
```

## Critical behavior implemented

- Window creation is attached directly to `app.on("ready")` (no uncalled async wrapper).
- Loads `https://web.whatsapp.com` by default, but allows temporary override with `WHATSAPP_START_URL`.
- Uses an explicit desktop User-Agent to avoid mobile/app-store redirects.
- Enables explicit WebView preferences (`sandbox`, `contextIsolation`, `webSecurity`, etc.).
- On Linux, disables hardware acceleration to reduce GTK/GLX startup issues.
- Intercepts external links and opens them in the system default browser.
