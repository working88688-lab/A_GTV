<!--
    desc: 底部菜单
    date: 2024.03.30
-->
<script setup>
// 当前实例
const _route = useRoute()
const __ = useNuxtApp()

// 参数变量
const { tabBar } = useAppConfig()
const cdnPrefix = useRuntimeConfig().app.cdnURL || '' // '/tang/' 或空
// 设置默认(底部)
const tabactive = ref('/home')
watch(
  () => _route.path,
  (path) => {
    // 获取当前 修复之前路由不能带/h bug
    const defalut = tabBar.find(e => path === e.router)
    // 绑定当前
    tabactive.value = defalut?.router ?? ''
  },
  { deep: true, immediate: true },
)

// 更新菜单(底部)
function onTabChange(e) {
  // navigateTo(`${e.router}`);
  __.$Replace(`${e.router}`)
}
</script>

<template>
  <van-tabbar
    v-model="tabactive"
    :border="false"
    placeholder
    :fixed="false"
    z-index="2000"
  >
    <van-tabbar-item
      v-for="(e, index) in tabBar"
      :key="index"
      :index="`${index}`"
      :name="e.router"
      @click="() => onTabChange(e)"
    >
      <span>{{ e.title }}</span>
      <template #icon="props">
        <img :key="e.router" :src="`${tabactive === e.router ? `${cdnPrefix}${e.iconselect}` : `${cdnPrefix}${e.icon}`}?v=1.0.0`">
      </template>
    </van-tabbar-item>
  </van-tabbar>
</template>

<style lang="postcss">
.van-tabbar {
  .van-tabbar-item {
    img {
      width: 24px;
      height: 24px;
    }
  }
}
</style>
