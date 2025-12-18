<script setup lang="ts">
import type { BannerItem, SeedResult } from '@types'

const globalStore = useGlobalStore()
const { seed_tab } = storeToRefs(globalStore)
const seedTab = ref(seed_tab.value[0]?.sort || '')

const banners = ref<BannerItem[]>([])
const { listData, execute, loading, refresh, isEmpty, isEnd, result } = useFetchList<SeedResult>({
  api: 'api/seed/post',
  params: {
    sort: seedTab.value,
  },
  success() {
    const { banners: banner } = result.value?.data
    if (banner?.length) {
      banners.value = banner
    }
  },
  immediate: true,
  fields: 'posts',
  startRefreshEmptyData: true,
})

watch(
  () => seedTab.value,
  (val) => {
    refresh({ sort: val })
  },
)
</script>

<template>
  <dx-container>
    <template #default=" { height }">
      <dx-list>
        <dx-ads class="mb-1" :list="banners" ad-key="seed" ad-name="种子"/>
        <div :style="`height: ${height}px`">
          <dx-tabs
            v-if="seed_tab?.length"
            v-model:active="seedTab"
            stop-propagation
            class="nest-tabs text-medium first-no-padding"
            theme="line"
            shrink
            static
            gap="18px"
          >
            <van-tab
              v-for="item in seed_tab"
              :key="item.sort"
              :name="item.sort"
              :title="item.name"
            />
          </dx-tabs>
          <dx-list
            class="nest-list"
            :loading="loading"
            :pull-down-refresh="refresh"
            :pullup="execute"
            :is-empty="isEmpty"
            :is-end="isEnd"
          >
            <div class="dx-grid-2 gap-1 px-2.2">
              <seed-item v-for="(item, index) in listData" :key="index" :item="item as any" />
            </div>
          </dx-list>
        </div>
      </dx-list>
    </template>
  </dx-container>
</template>

<style lang="postcss" scoped>
.nest-list {
  height: calc(100% - 54px);
}
</style>
