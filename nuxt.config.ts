// https://nuxt.com/docs/api/configuration/nuxt-config
// import wasm from 'vite-plugin-wasm'
import { fileURLToPath } from 'node:url'
import minimist from 'minimist'

const args = minimist(process.argv.slice(2))
const isDebugMode = args.mode === 'debug' || process.env.NODE_ENV === 'development'

export default defineNuxtConfig({
  ssr: false,
  debug: isDebugMode,

  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'GTV',
      short_name: 'GTV',
      theme_color: '#000000',
      background_color: '#000000',
      display: 'standalone',
      prefer_related_applications: false,
      start_url: '.',
      icons: [
        {
          src: '/logo.png',
          sizes: '108x108',
          type: 'image/png',
        },

      ],
    },
    devOptions: {
      enabled: true,
    },
    injectRegister: false,
    client: {
      registerPlugin: false,
    },
  },
  experimental: {
    payloadExtraction: false,
  },
  router: {
    options: {
      hashMode: true,
    },
  },

  devtools: { enabled: false },

  // 设置别名
  alias: {
    '@': fileURLToPath(new URL('.', import.meta.url)),
    '@api': fileURLToPath(new URL('./api', import.meta.url)),
    '@store': fileURLToPath(new URL('./store', import.meta.url)),
    '@plugins': fileURLToPath(new URL('./plugins', import.meta.url)),
    '@config': fileURLToPath(new URL('./config', import.meta.url)),
    '@images': fileURLToPath(new URL('./assets/images', import.meta.url)),
    '@styles': fileURLToPath(new URL('./assets/styles', import.meta.url)),
    '@components': fileURLToPath(new URL('./components', import.meta.url)),
    '@types': fileURLToPath(new URL('./types', import.meta.url)),
    '@assets': fileURLToPath(new URL('./assets', import.meta.url)),
    '@utils': fileURLToPath(new URL('./utils', import.meta.url)),
    '@views': fileURLToPath(new URL('./views', import.meta.url)),
    '@db': fileURLToPath(new URL('./database', import.meta.url)),
  },

  // 组件导入
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],

  // 安装模块
  modules: ['@vant/nuxt', '@pinia/nuxt', 'pinia-plugin-persistedstate/nuxt', 'nuxt-icons', '@nuxt/image', '@nuxtjs/device', '@vite-pwa/nuxt'],

  // // 国际化
  // i18n: {
  //   vueI18n: './i18n'
  // },

  // 全局样式
  css: ['@styles/index.css'],

  // 安装插件
  plugins: [
    // 基础配置
    { src: '@plugins/pinia-plugin' },
    { src: '@plugins/util-plugin' },
    { src: '@plugins/vant-plugin' },
    { src: '@plugins/crypto-work-plugin', mode: 'client' },
    { src: '@plugins/localstorage-plugin', mode: 'client' },
    { src: '@plugins/resize-plugin', mode: 'client' },

    // 接口配置
    { src: '@plugins/crypto-plugin' },
    { src: '@plugins/oauth-plugin' },
    { src: '@api/http' },
    { src: '@api' },
    { src: '@plugins/report-plugin', mode: 'client' },
    { src: '@plugins/web-sdk-plugin', mode: 'client' },
    { src: '@plugins/global-plugin' },

    // 工具配置
    { src: '@plugins/directive-plugin' },

    { src: '@plugins/emitter-plugin' },

    // 初始启动器
    { src: '@plugins/navigator-plugin', mode: 'client' },

    { src: '@plugins/analytics-plugin' },

    // { src: '@plugins/errorPlugin' }
  ],
  // 模板配置
  app: {

    head: {
      title: 'GTV',
      htmlAttrs: {
        lang: 'zh-CN',
        style: 'font-size: 37.5px;',
        id: 'mobile',
      },
      meta: [
        { charset: 'utf-8' },
        {
          name: 'viewport',
          content:
            'width=device-width, user-scalable=no, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, viewport-fit=cover',
        },
        {
          name: 'keywords',
          content:
            'GTV',
        },
        { name: 'og:title', content: 'GTV' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'robots', content: 'index' },
        { name: 'referrer', content: 'same-origin' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
        { name: 'apple-mobile-web-app-title', content: 'GTV' },
        { name: 'screen-orientation', content: 'portrait' },
        { name: 'x5-orientatio', content: 'portrait' },
        { name: 'full-screen', content: 'yes' },
        { name: 'x5-fullscreen', content: 'true' },

      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
      script: [
        { src: '/js/web-sdk-v1.0.9.js', defer: true },
      ],
    },
  },

  // 钩子处理
  hooks: {},

  vite: {
    esbuild: {
      drop: isDebugMode ? [] : ['console', 'debugger'],
    },

    plugins: [
      {
        name: 'vite-plugin-glob-transform',
        transform(code: string, id: string) {
          if (id.includes('nuxt-icons')) {
            return {
              code: code.replace(/as:\s*['"]raw['"]/g, 'query: "?raw", import: "default"'),
              map: null,
            }
          }
        },
      },
    ],

    // plugins: [wasm()]
  },

  build: {
    analyze: {
      projectRoot: '.',
      filename: 'stats.html',
      title: 'Rollup Visualizer',
      template: 'treemap',
      open: true,
      gzipSize: true,
    },
  },

  postcss: {
    plugins: {
      'postcss-import': {},
      'tailwindcss': {},
      'tailwindcss/nesting': {}, // 如果需要使用 Tailwind CSS 的嵌套功能
      'postcss-nested': {}, // 添加这个插件来处理嵌套规则
      'autoprefixer': {},
      'postcss-pxtorem': {
        rootValue: 37.5,
        propList: ['*', '!border-top-width', '!border-bottom-width', '!border', '!border-top', '!border-bottom'],
        minPixelValue: 2,
      },
    },
  },

  imports: {
    dirs: [
      `${fileURLToPath(new URL('./store', import.meta.url))}`,
      `${fileURLToPath(new URL('./database', import.meta.url))}`,
      `${fileURLToPath(new URL('./api/core', import.meta.url))}`,
      `${fileURLToPath(new URL('./utils/constants', import.meta.url))}`,
    ],
  },

  nitro: {
    compressPublicAssets: {
      gzip: true,
    },
  },

  compatibilityDate: '2025-01-08',

})
