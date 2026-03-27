// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/seo',
    '@nuxtjs/i18n',
    '@nuxtjs/google-fonts',
  ],

  // SEO Module Configuration
  site: {
    url: 'https://fishionaire.nl',
    name: 'Fishionaire',
    description: 'Websites, platforms & custom tools voor het MKB — Fishionaire is jouw webdesign partner.',
    defaultLocale: 'nl',
  },

  // Sitemap
  sitemap: {
    enabled: true,
  },

  // Robots
  robots: {
    enabled: true,
  },

  // Schema.org
  schemaOrg: {
    enabled: true,
  },

  // OG Image
  ogImage: {
    enabled: true,
  },

  // i18n Configuration
  i18n: {
    locales: [
      { code: 'nl', language: 'nl-NL', name: 'Nederlands', file: 'nl.ts' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.ts' },
    ],
    defaultLocale: 'nl',
    strategy: 'prefix_except_default',
    langDir: '../i18n',
    lazy: true,
  },

  // Google Fonts
  googleFonts: {
    families: {
      'Plus+Jakarta+Sans': [400, 500, 600, 700, 800],
    },
    display: 'swap',
    preload: true,
  },

  // Global CSS
  css: [
    '~/assets/styles/global.css',
    '~/assets/styles/animations.css',
    '~/assets/styles/utilities.css',
  ],

  // App head defaults
  app: {
    head: {
      htmlAttrs: { lang: 'nl' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },

  // SEO meta defaults
  seo: {
    meta: {
      description: 'Fishionaire — Professionele websites, platforms & custom tools voor het MKB. Van bakker tot financieel adviseur.',
      author: 'Fishionaire',
      themeColor: [
        { content: '#030306', media: '(prefers-color-scheme: dark)' },
        { content: '#ffffff', media: '(prefers-color-scheme: light)' },
      ],
      colorScheme: 'dark light',
      ogSiteName: 'Fishionaire',
      ogType: 'website',
    },
  },
})
