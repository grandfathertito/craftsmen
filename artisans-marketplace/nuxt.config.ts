import { resolve } from 'path'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['vuetify-nuxt-module', '@nuxtjs/i18n'],
  vuetify: {
    vuetifyOptions: {
      icons: {
        defaultSet: 'mdi',
      },
    },
  },
  i18n: {
    locales: [
      {
        code: 'en',
        name: 'English',
        file: resolve(__dirname, './locales/en.json'),
      },
      {
        code: 'fr',
        name: 'Français',
        file: resolve(__dirname, './locales/fr.json'),
      },
      {
        code: 'ar',
        name: 'العربية',
        file: resolve(__dirname, './locales/ar.json'),
      },
    ],
    lazy: true,
    langDir: 'locales',
    defaultLocale: 'en',
  },
})
