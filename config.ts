/**
 * Project-level tooling config. Server/Web app settings live here so the
 * README and CLI stay free of ad-hoc flags.
 */
export const appConfig = {
  /**
   * Local dev/preview bind address. Set to `"0.0.0.0"` only if you
   * intentionally want the dev server reachable from other devices.
   */
  host: "localhost",

  /** Vite dev-server port (`pnpm dev`). */
  devPort: 8081,

  /** Vite preview-server port (`pnpm preview`). */
  previewPort: 4173,

  /** Fail instead of auto-relocating to another free port. */
  strictPort: true,
} as const;
