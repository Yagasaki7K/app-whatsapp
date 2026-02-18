import { contextBridge, shell } from "electrobun";

function findExternalAnchor(target: EventTarget | null): HTMLAnchorElement | null {
  if (!(target instanceof Element)) {
    return null;
  }

  const anchor = target.closest("a[target='_blank']");
  if (!(anchor instanceof HTMLAnchorElement)) {
    return null;
  }

  const href = anchor.href?.trim();
  if (!href) {
    return null;
  }

  return anchor;
}

function installExternalLinkInterceptor() {
  window.addEventListener(
    "click",
    (event) => {
      const anchor = findExternalAnchor(event.target);
      if (!anchor) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      void shell.openExternal(anchor.href);
    },
    true,
  );
}

contextBridge.exposeInMainWorld("whatsappWrapper", {
  openExternal: (url: string) => shell.openExternal(url),
});

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", installExternalLinkInterceptor, { once: true });
} else {
  installExternalLinkInterceptor();
}
