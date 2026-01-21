<script setup lang="ts">
import type {
  AdItem,
  BannerItem,
} from '@types'

const { data, loading, execute } = useMyFetch<{
  ads: BannerItem[] | AdItem[]
  list: Array<{
    cover: string
    title: string
    id: number
    type: 1 | 2 | 3
  }>
}>({
  api: '/api/ai/ai_nav',
  success() {
    console.log(data.value, 123);
    
  }
})

const NAV_MAP = {
  1: '/ai/undressing',
  2: '/ai/home',
  3: '/ai/magic',
} as const

const { key } = useKeepAlive({
  active() {
    execute()
  },
})
</script>

<template>
  <div v-if="key" :key class="container px-1.5">
    <dx-spin v-show="loading" />
    <dx-ads :list="data.ads" />
    <div class="grid grid-cols-1 gap-1 mt-2">
      <nuxt-link v-for="item in data?.list " :to="NAV_MAP[item.type]">
        <dx-image :src="item.cover" loading-height="3rem" />
      </nuxt-link>
    </div>
  </div>
</template>

<style scoped>

</style>
