// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  pages: true,
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss',
    'vuetify-nuxt-module',
    '@nuxt/icon'
  ],
  routeRules: {
    // Avoid 404 when client requests /_nuxt/ (trailing slash) instead of /_nuxt/<file>
    '/_nuxt/': { redirect: '/' }
  }
})