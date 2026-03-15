import { fileURLToPath } from 'node:url';
import { defineNuxtConfig } from 'nuxt/config';


export default defineNuxtConfig({
  ssr: false,
  runtimeConfig: {
    public: {
      siteName: 'Наши Суши',
    },
  },
  app: {
    head: {
      title: 'Наши Суши',
      titleTemplate: '%s | Кафе Место',
      meta: [
        { name: 'description', content: 'Доставка роллов' },
      ],
      
    },
  },
  devtools: { enabled: true },
  devServer: {
      host: "127.0.0.1",
    port: 3000,
  },
  nitro: {
    compressPublicAssets: true,
  },
  modules: ['@nuxt/image', '@nuxt/eslint'],
  css: ['@assets/scss/main.scss'],
  components: [
    {
      path: '@components/',
      pathPrefix: false
    },
    {
      path: '@components/layout',
      prefix: 'App'
    }
  ],
  alias: {
    '@': fileURLToPath(new URL('./app', import.meta.url)),
  '@app': fileURLToPath(new URL('./app', import.meta.url)),
    '@components': fileURLToPath(new URL('./app/components', import.meta.url)),
  '@ui': fileURLToPath(new URL('./app/components/ui', import.meta.url)),
  '@layout': fileURLToPath(new URL('./app/components/layout', import.meta.url)),
  '@feature': fileURLToPath(new URL('./app/components/feature', import.meta.url)),
  '@composables': fileURLToPath(new URL('./app/composables', import.meta.url)),
  '@assets': fileURLToPath(new URL('./app/assets', import.meta.url)),
    '~/': fileURLToPath(new URL('./app', import.meta.url)),
  '@/': fileURLToPath(new URL('./app', import.meta.url))
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
          
          @use "@assets/scss/abstracts/variables" as *;
          @use "@assets/scss/tokens/index" as *;
          
          `
        }
      }
    },
    optimizeDeps: {
      include: [
        '@vue/devtools-core',
        '@vue/devtools-kit',
      ]
    }
  },
  typescript: {
    strict: true,
    typeCheck: true
  },

  
  compatibilityDate: '2025-07-15'
})