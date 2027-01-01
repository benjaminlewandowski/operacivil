import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: { lang: "de" },
    },
  },
  compatibilityDate: "2025-07-15",
  css: ["~/assets/css/main.css"],
  devtools: { enabled: true },
  experimental: {
    buildCache: true,
    typedPages: true,
    viewTransition: true,
  },
  modules: [
    "@nuxt/content",
    "@nuxt/icon",
    "@nuxt/fonts",
    "@nuxt/image",
    "shadcn-nuxt",
    "nuxt-studio",
  ],
  shadcn: {
    componentDir: "./app/components/ui",
    prefix: "",
  },
  studio: {
    repository: {
      branch: "main",
      owner: "benjaminlewandowski",
      provider: "github",
      repo: "operacivil",
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
