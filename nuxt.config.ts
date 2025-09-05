// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css:['~/assets/css/global.css','~/assets/css/null.css'],
  modules: ['@nuxt/fonts', '@nuxt/image'],
  image: {
    dir: 'assets/images'
  },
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
      {
        name: 'Nunito_Medium',
        src: '/Nunito/Nunito-Medium.ttf',
        weight:400,
        provider:'local'
      },
      {
        name: 'Nunito_Regular',
        src: '/Nunito/Nunito-Regular.ttf',
        weight:400,
        provider:'local'
      },
    ],
  },

})