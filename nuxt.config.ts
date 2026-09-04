// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({

  modules: ['@nuxtjs/tailwindcss', '@nuxt/eslint'],

  // Register components by filename only, so `components/landing/HeroHome.vue`
  // resolves as `<HeroHome>`, not `<LandingHeroHome>` — matching page usage.
  components: {
    dirs: [{ path: '~/components', pathPrefix: false }],
  },

  devtools: { enabled: true },

  app: {
    head: {
      title: 'Fennel & Love — Prompt to Game',
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Fennel & Love — a prompt-to-game ecosystem. Write a prompt, grow a playable game. Fennel (Lisp→Lua) meets Löve2D.',
        },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap',
        },
      ],
    },
  },
  compatibilityDate: '2024-11-01',

  // Static generation for painless Vercel deploy.
  // Game pages are dynamic client-side; shell is pre-rendered.
  nitro: {
    prerender: {
      routes: ['/', '/store', '/create'],
    },
  },

  typescript: {
    strict: true,
  },

  eslint: {
    config: {
      stylistic: true,
    },
  },
})
