# app-whatsapp (Electrobun)

Lightweight desktop wrapper for **WhatsApp Web** using **Electrobun** (Bun + native WebView).

## Project structure

- `src/main.ts`: native/backend process (window creation, URL loading, and desktop User-Agent).
- `src/preload.ts`: injected WebView script to intercept external links (`target="_blank"`).
- `src/global.d.ts`: global types for the API exposed on `window`.
- `electrobun.config.ts`: Electrobun entry configuration.

## Prerequisites

- [Bun](https://bun.sh) installed.

## Run now

```bash
bun install
bun run dev
```

## Build executable

```bash
bun run build
```

## Critical behavior implemented

- Loads `https://web.whatsapp.com`.
- Uses an explicit desktop User-Agent to avoid mobile/app-store redirects.
- Intercepts external links and opens them in the system default browser.
