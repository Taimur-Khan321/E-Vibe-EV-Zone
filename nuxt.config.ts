// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxtjs/i18n'],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'E-vibe EV Zone | Official LD Electric Bikes — Attock',
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'E-vibe EV Zone on Kamra Road, Attock — official authorized LD (Lal Din) electric scooter dealer. Test rides, warranty support, spare parts & EMI options.',
        },
        { name: 'theme-color', content: '#070709' },
        { property: 'og:title', content: 'E-vibe EV Zone | LD Electric Bikes Attock' },
        {
          property: 'og:description',
          content: 'Ride Electric. Ride Smart. Official LD dealer on Kamra Road, Attock.',
        },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,400&family=Noto+Nastaliq+Urdu:wght@400;700&family=Syne:wght@600;700;800&display=swap',
        },
      ],
    },
  },

  i18n: {
    locales: [
      { code: 'en', language: 'en-PK', name: 'English', file: 'en.json' },
      { code: 'ur', language: 'ur-PK', name: 'اردو', file: 'ur.json', dir: 'rtl' },
    ],
    defaultLocale: 'en',
    lazy: true,
    langDir: 'locales',
    strategy: 'no_prefix',
    detectBrowserLanguage: false,
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
    },
  },
})
