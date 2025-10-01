// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ['./src/app/styles/main.scss'],
  typescript: {
    typeCheck: true,
    strict: true
  },
  modules: ['@pinia/nuxt'],
  runtimeConfig: {
    public: {
      appName: 'Каталог товаров с корзиной'
    }
  },
  srcDir: 'src/',
  dir: {
    layouts: 'app/layouts'
  },
  components: [
    {
      path: '~/entities',
      pathPrefix: false,
      prefix: 'Entity'
    },
    {
      path: '~/widgets',
      pathPrefix: false,
      prefix: 'Widget'
    },
    {
      path: '~/features',
      pathPrefix: false,
      prefix: 'Feature'
    },
    {
      path: '~/shared',
      pathPrefix: false,
      prefix: 'Shared'
    }
  ]
});
