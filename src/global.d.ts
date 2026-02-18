export {};

declare global {
  interface Window {
    whatsappWrapper: {
      openExternal: (url: string) => Promise<void>;
    };
  }
}
