<script setup>
const { config } = useGlobalStore()
useSeoMeta({
  title: config.seo_key || '汤头条',
  description: config.seo_desc
    || '汤头条(汤头条app)是一款拥有AI算法的精品视频分享观看平台，各大明星绯闻实锤视频，经典港台明星过往三级，知名网红不雅视频泄露分享以及海量网黄妹纸为您服务。下载汤头条app安卓及IOS版本，请认准汤头条官网！',
  ogTitle: '汤头条',
  ogDescription:
    '汤头条(汤头条app)是一款拥有AI算法的精品视频分享观看平台，各大明星绯闻实锤视频，经典港台明星过往三级，知名网红不雅视频泄露分享以及海量网黄妹纸为您服务。下载汤头条app安卓及IOS版本，请认准汤头条官网！',
  ogImage: '/favicon.ico',
  ogUrl: location.href,
  twitterTitle: '汤头条',
  twitterDescription:
    '汤头条(汤头条app)是一款拥有AI算法的精品视频分享观看平台，各大明星绯闻实锤视频，经典港台明星过往三级，知名网红不雅视频泄露分享以及海量网黄妹纸为您服务。下载汤头条app安卓及IOS版本，请认准汤头条官网！',
  twitterImage: '/favicon.ico',
  twitterCard: 'summary',
})

useHead({
  htmlAttrs: {
    lang: 'en',
  },
  meta: [
    {
      name: 'keywords',
      content: config.keywords || 'GVT',
    },
  ],
  link: [
    {
      rel: 'icon',
      type: 'image/x-icon',
      href: '/favicon.ico',
    },
  ],
  link: [
    {
      rel: 'preload',
      as: 'image',
      href: '/images/modal/16-grid.png', // 图片的路径
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/modal/notice_head.png', // 图片的路径
    },
  ],
})
/**
 * 当前实例
 */
const historyStore = useHistoryStore()

const keepalive = computed(() => {
  return {
    include: [...historyStore.keepalive],
    max: 100,
  }
})
</script>

<template>
  <Html>
    <Body>
      <NuxtLayout>
        <NuxtLoadingIndicator />
        <NuxtPwaManifest />
        <NuxtPage :page-key="route => route.name" :keepalive="keepalive" />
      </NuxtLayout>
    </Body>
  </Html>
</template>
