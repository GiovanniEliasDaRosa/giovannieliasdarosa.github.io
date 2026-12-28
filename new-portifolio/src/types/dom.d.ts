export {};

declare global {
  interface HTMLDivElement {
    // Non-standard property supported by Firefox
    readonly scrollLeftMax?: number;
  }
}
