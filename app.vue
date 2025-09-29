<script setup>
const { config } = useGlobalStore()
useSeoMeta({
  title: config.seo_title || 'GTV',
  description: config.seo_description
    || 'GTV(GTVapp)是一款拥有AI算法的精品视频分享观看平台，各大明星绯闻实锤视频，经典港台明星过往三级，知名网红不雅视频泄露分享以及海量网黄妹纸为您服务。下载GTVapp安卓及IOS版本，请认准GTV官网！',
  ogTitle: 'GTV',
  ogDescription:
    'GTV(GTVapp)是一款拥有AI算法的精品视频分享观看平台，各大明星绯闻实锤视频，经典港台明星过往三级，知名网红不雅视频泄露分享以及海量网黄妹纸为您服务。下载GTVapp安卓及IOS版本，请认准GTV官网！',
  ogImage: '/favicon.ico',
  ogUrl: location.href,
  twitterTitle: 'GTV',
  twitterDescription:
    'GTV(GTVapp)是一款拥有AI算法的精品视频分享观看平台，各大明星绯闻实锤视频，经典港台明星过往三级，知名网红不雅视频泄露分享以及海量网黄妹纸为您服务。下载GTVapp安卓及IOS版本，请认准GTV官网！',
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
      content: config.seo_keywords || 'GTV',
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
