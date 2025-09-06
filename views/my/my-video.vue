<script setup lang="ts">
import type { VideoItem } from '~/types';

const affect = ref(false)
const listRef = useTemplateRef('list')
const globalStore = useGlobalStore()
const renderedMap = new Map<any, any>()
const scrollPosition = ref({
  0: 0,
  1: 0,
  2: 0,
  3: 0,
  4: 0,
})
const { listData, loading, isEmpty, isEnd, execute, result, reset, refresh } = useFetchGtvList<VideoItem>({
  api: '/api/users/videos',
  params: {
    uid: 1
  }
})

function search(val: string) {
  affect.value = true
  refresh({
    keyword: val
  }).finally(() => {
    affect.value = false
  })
} 

function onScroll(e: number) {
  // @ts-ignore
  scrollPosition.value[activeTab.value] = e
}
function onSwipe(d: 'left' | 'right') {
  if (d === 'left' && activeTab.value < 4) {
    activeTab.value += 1
    onTabchange()
  }

  if (d === 'right' && activeTab.value > 0) {
    activeTab.value -= 1
    onTabchange()
  }
}

async function onTabchange() {
  if (!renderedMap.get(activeTab.value)) {
    affect.value = true
    renderedMap.set(activeTab.value, 1)

    return refresh().finally(() => {
      affect.value = false
    })
  }
  await nextTick()
  setTimeout(() => {
    // @ts-ignore
    const cachedScrollHeight = scrollPosition.value[activeTab.value]
    const strickyBar = document.querySelector('.tabs-stricky-bar')
    const strickyBarRect = strickyBar?.getBoundingClientRect()
    const top = strickyBarRect?.top ?? 0
    if (cachedScrollHeight && Math.abs(Math.floor(top) - Math.floor(1.3333 * globalStore.rootFontSize)) <= 1) {
      listRef.value?.scrollTo(cachedScrollHeight)
    }
  })
}
function extendReset() {
  reset()
  scrollPosition.value = {
    0: 0,
    1: 0,
    2: 0,
    3: 0,
    4: 0,
  }
  renderedMap.clear()
  listRef.value?.resetScroll?.()
}

const { key, activeTab } = useKeepAlive({
  reset: extendReset,
  active: () => {
    refresh()
  },
})

</script>

<template>
  <dx-list-view
    ref="list"
    class="video-wrapper"
    :key="key"
    :list-props="{
      loading: loading,
      isEnd: isEnd,
      pullDownRefresh: refresh,
      pullup: execute,
      showEnd: false,
      isEmpty: false,
    }"
    :is-empty="isEmpty"
    :is-end="isEnd"
    :scroll-handler="onScroll"
    :loading="affect"
    @swipe="onSwipe"
  >
    <template #tabs>
      <dx-tabs
        v-model:active="activeTab"
        theme="line"
        center
        static
        @change="onTabchange"
      >
        <van-tab title="上架中" />
        <van-tab title="待审核" />
        <van-tab title="未通过" />
        <van-tab title="已下架" />
      </dx-tabs>
    </template>
    <template #middle>
      <dx-search @search="search" />
    </template>
    <template #list>
      <div class="dx-grid-2 px-0 gap-[7px]">
        <video-item
          v-for="(item,) in listData"
          :key="item.id"
          :type="0"
          show-top
          :item="item"
        />
      </div>
    </template>

    <template #btn>
      <dx-link to="/video/publish" class="btn-group">
        <dx-button class="w-full" round>发布视频</dx-button>
      </dx-link>
    </template>
  </dx-list-view>
</template>

<style lang="less" scoped>
.video-wrapper {

  :deep(.list-content) {
    padding: 0 16px;

    .tabs-stricky-bar {
      padding: 0 0 15px;
      top: -1px;
    }

    .van-tab {
      flex: 1;
    }
  }

  .dx-grid-2{
    padding-left: 0;
    padding-right: 0;
  } 

  .btn-group {
    padding: 26.5px 16px 50px;

    :deep(.van-button) {
      border: none;
      background-image: var(--btn-linear-gradient-bg);

      .van-button__text {
        font-size: 16px;
      }
    }
  }
}
</style>