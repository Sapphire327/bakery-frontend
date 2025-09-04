// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css:['~/assets/css/global.css'],
  modules: ['@nuxt/fonts', '@nuxt/image'],
  fonts: {
    families: [
      {
        name: 'Amatic-SC_Bold',
        src: '/Amatic_SC/AmaticSC-Bold.ttf',
        weight:800,
        provider:'local'
      },
      {
        name: 'Amatic-SC_Regular',
        src: '/Amatic_SC/AmaticSC-Regular.ttf',
        weight:400,
        provider:'local'
      },
    ],
  },

})