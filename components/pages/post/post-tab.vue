<script setup lang="ts">
import type { AdItem, TabItem } from '@types'

const { active = false } = defineProps<{
  active?: boolean
}>()

const { post_sort_tab } = useGlobalStore()
const duration = ref(0)
const animated = ref(false)
const tab_state = ref<number | string | undefined>(1)
const tabs = ref<TabItem[]>([])
const ads = ref<AdItem[]>([])
const { data } = useMyFetch<{ list: { tab: [], ads: [] } }>({
  api: '/api/community/home',
  immediate: true,
  success() {
    tabs.value = data.value?.list?.tab ?? []
    ads.value = data.value?.list?.ads ?? []
    const activeItem = tabs.value.find(item => item.type !== 'follow')
    tab_state.value = activeItem?.id ?? 1

    nextTick(() => {
      animated.value = true

      // 延迟恢复duration
      setTimeout(() => {
        duration.value = 0.3
      }, 1000)
    })
  },
})
</script>

<template>
  <dx-tabs
    v-model:active="tab_state"
    class="text-medium first-no-padding"
    gap="18px"
    shrink
    :duration="duration"
    theme="line"
    stop-propagation
    :animated="animated"
    :swipeable="animated"
  >
    <van-tab v-for="tab in tabs" :title="tab.name" :key="tab.id" :name="tab.id">
      <dx-ads v-if="ads && ads.length" :list="ads" ad-key="post" ad-name="社区" />
      <post-follow v-if="tab.type === 'follow'" :active-tab="tab_state" />
      <dx-resource-list
        v-else
        use-page
        api="api/community/list_construct"
        :loading-when-refresh="false"
        :tabs="post_sort_tab"
        :params="{ category_id: tab.id }"
        sort-key="sort"
        fields="list"
        :show-top-banner="false"
        :show-top-runner="false"
      >
        <template #topic="{ data }">
          <post-topic-items :data="data" />
        </template>
        <template #list="{ items }">
          <div class="dx-grid-1">
            <post-item v-for="item in items" :key="item.id" bg-class="" lass="" :item="item" />
          </div>
        </template>
      </dx-resource-list>
    </van-tab>
  </dx-tabs>
  <van-floating-bubble
    v-if="active"
    class="!top-[-40px]"
    axis="xy">
    <dx-link :to="`/post/publish?p_type=0`">
      <img class="w-[48px] h-[48px]" src="@assets/images/post/ic_fb.png">
    </dx-link>
  </van-floating-bubble>
</template>
