import { loadEnv, defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { appConfig } from "./config";
import { parseApiBaseUrl } from "./src/lib/api-url";
import { buildSecurityHeaders } from "./src/lib/security-headers";

function resolveApiBaseUrl(mode: string, command: "build" | "serve"): string {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const configured = process.env.VITE_API_BASE_URL ?? env.VITE_API_BASE_URL;
  if (!configured) {
    if (command === "build") {
      throw new Error(
        "VITE_API_BASE_URL is required for production builds (an HTTPS API origin, or loopback HTTP for tests)"
      );
    }
    return parseApiBaseUrl("http://localhost:8080");
  }
  return parseApiBaseUrl(configured);
}

function emitSecurityHeaders(apiBaseUrl: string): Plugin {
  return {
    name: "bookingsys-security-headers",
    apply: "build",
    writeBundle(options) {
      const outDir = options.dir ?? path.resolve(__dirname, "dist");
      writeFileSync(
        path.resolve(outDir, "security-headers.generated.conf"),
        buildSecurityHeaders(apiBaseUrl),
        "utf8",
      );
    },
  };
}

export default defineConfig(({ command, mode }) => {
  const apiBaseUrl = resolveApiBaseUrl(mode, command);
  return {
    server: {
      host: appConfig.host,
      port: appConfig.devPort,
      strictPort: appConfig.strictPort,
    },
    preview: {
      host: appConfig.host,
      port: appConfig.previewPort,
      strictPort: appConfig.strictPort,
    },
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: "autoUpdate",
        injectRegister: "auto",
        includeAssets: ["favicon-32.png", "apple-touch-icon.png"],
        manifest: {
          name: "pixelscherries",
          short_name: "pixelscherries",
          description: "WhatsApp-first booking desk for massage shops",
          theme_color: "#0f766e",
          background_color: "#f8fafc",
          display: "standalone",
          start_url: "/",
          scope: "/",
          icons: [
            { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
            { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
            {
              src: "/icons/icon-maskable-512.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "maskable",
            },
          ],
        },
        workbox: {
          globPatterns: ["**/*.{js,css,html,svg,png,ico,woff,woff2}"],
          navigateFallback: "index.html",
          cleanupOutdatedCaches: true,
        },
      }),
      emitSecurityHeaders(apiBaseUrl),
    ],
    resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  };
});
