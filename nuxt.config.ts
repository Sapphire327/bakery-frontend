// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css:['~/assets/css/global.css','~/assets/css/null.css'],
  modules: ['@nuxt/fonts', '@nuxt/image','motion-v/nuxt'],

  fonts: {
    families: [
      {
        name: 'Amatic-SC_Bold',
        src: '/fonts/Amatic_SC/AmaticSC-Bold.ttf',
        weight:800,
        provider:'local'
      },
      {
        name: 'Amatic-SC_Regular',
        src: '/fonts/Amatic_SC/AmaticSC-Regular.ttf',
        weight:400,
        provider:'local'
      },
      {
        name: 'Nunito_Medium',
        src: '/fonts/Nunito/Nunito-Medium.ttf',
        weight:400,
        provider:'local'
      },
      {
        name: 'Nunito_Regular',
        src: '/fonts/Nunito/Nunito-Regular.ttf',
        weight:400,
        provider:'local'
      },
      {
        name: 'Nunito_Light',
        src: '/fonts/Nunito/Nunito-Light.ttf',
        weight:200,
        provider:'local'
      },
    ],
  },

})