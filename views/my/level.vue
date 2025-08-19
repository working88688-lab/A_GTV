<script setup lang="ts">
import type { UserInfo } from '~/types'

interface CreatorData {
  profit: {
    title: string
    item: string[]
  }
  rule_table: string
  top_icon: string
  user: UserInfo
  regulation: {
    title: string
    item: string
  }
}

const { data, loading, execute } = useMyFetch<CreatorData>({
  api: 'api/mine/levelInfo',
  immediate: true,
})
</script>

<template>
  <div class="container">
    <dx-list class="px-1" :loading="loading" :pull-down-refresh="execute">
      <div class="w-10 mx-auto mt-1 mb-2">
        <dx-image :src="data.top_icon" />
      </div>

      <div class="m-0 rounded px-1 py-2 creator-item">
        <div class="flex text-white">
          <div class="w-5 flex-shrink-0">
            <dx-image class="rounded-full" :src="data.user?.thumb_url" />
          </div>
          <div class="mx-1.5">
            <div class="mb-0.5">
              {{ data.user?.nickname }}
            </div>
            <div class="bg-primary rounded-lg px-1 text-sm fit-content">
              {{ data.user?.vip_level_str }}
            </div>
          </div>
          <div class="ml-auto text-base3">
            非认证创作者
          </div>
        </div>
        <div class="dx-grid-2 text-center mt-2 text-base3">
          <div>粉丝团收益{{ data.user?.club_total_coins ?? 0 }}</div>
          <div>推广收益{{ data.user?.proxy_total ?? 0 }}</div>
        </div>
      </div>

      <div class="mt-1.5">
        <div class="text-center text-xl font-semibold mb-1">
          {{ data.profit?.title }}
        </div>
        <div class="dx-grid-1">
          <div v-for="item in data.profit?.item" :key="item" class="h-7">
            <dx-image class="rounded" :src="item" />
          </div>
        </div>
      </div>

      <div class="mt-2.5 pb-2">
        <div class="text-center text-xl font-semibold mb-2">
          {{ data.regulation?.title }}
        </div>
        <div v-for="item in data.regulation?.item" :key="item">
          <div>{{ item }}</div>
        </div>
        <div class="mt-3">
          <dx-image :src="data.rule_table" />
        </div>
      </div>
    </dx-list>
  </div>
</template>

<style lang="postcss" scoped>
.container {
  background-color: #fef2dc;
  color: #000;
  --color-scroller: var(--dx-primary-color);
}
.creator-item {
  background: linear-gradient(-45deg, #433266, #27262b, #27262b,  #353665);
}
</style>
