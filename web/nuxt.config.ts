// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ["@vite-pwa/nuxt"],
  runtimeConfig: {
    apiBase: "http://localhost:3001",
  },
  app: {
    head: {
      meta: [
        { name: "mobile-web-app-capable", content: "yes" },
        { name: "apple-mobile-web-app-capable", content: "yes" },
        { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
        { name: "apple-mobile-web-app-title", content: "Finance" },
      ],
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
        { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png" },
      ],
    },
  },
  pwa: {
    registerType: "autoUpdate",
    manifest: {
      name: "Finance",
      short_name: "Finance",
      description: "Personal finance tracker: accounts, transactions and balance history.",
      id: "/",
      start_url: "/",
      scope: "/",
      display: "standalone",
      theme_color: "#0b1d28",
      background_color: "#0b1d28",
      icons: [
        { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
        { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
    },
    generateSW: {
      // Static build assets only. Pages and /api responses carry balances and
      // must never be written to Cache Storage.
      globPatterns: ["**/*.{js,css,ico,png,svg,woff2}"],
      // Pages are server-rendered, so there is no app shell to fall back to.
      navigateFallback: null,
    },
    devOptions: { enabled: false },
  },
})
