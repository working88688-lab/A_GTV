<script setup lang="ts">
import type { TicketItem } from '~/types/my-type'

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
const tabList = [
  {
    title: '可用',
    id: 'all',
  },
  {
    title: '已使用',
    id: 'used',
  },
  {
    title: '已过期',
    id: 'timeout',
  },
]
const { key, activeTab } = useKeepAlive({
  reset: extendReset,
  active: () => {
    const params = {
      type: tabList[activeTab.value].id,
    }
    refresh(params)
  },
})

const { listData, loading, isEmpty, isEnd, execute, result, reset, refresh } = useFetchGtvList<TicketItem>({
  api: '/api/users/myMvTicket',
  params: {
    type: tabList[activeTab.value].id,
  },
  immediate: true,
  success() {
    // listData.value = [
    //   {name: 'name', expired_str: 'expired_str expired_str', status: 0, status_str: ''},
    //   {name: 'name', expired_str: 'expired_str expired_str', status: 1, status_str: 'status_str'},
    // ]
  },
})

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

    const params = {
      type: tabList[activeTab.value].id,
    }
    return refresh(params).finally(() => {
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
</script>

<template>
  <dx-list-view
    :key="key"
    ref="list"
    class="video-wrapper"
    :list-props="{
      loading,
      isEnd,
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
        <van-tab v-for="item in tabList" :title="item.title" />
      </dx-tabs>
    </template>
    <template #list>
      <div class="dx-grid-1 px-0 gap-[7px]">
        <div
          v-for="item in listData"
          :key="item.expired_str"
          class="ticket-item flex items-center justify-between"
        >
          <div>
            <h3 class="text-2xl text-base3 font-medium mb-1.5">
              {{ item.name }}
            </h3>
            <p class="text-base text-base8">
              有效期：{{ item.expired_str.split(' ')[0] }} 到期
            </p>
          </div>
          <div :class="`${item.status === 0 ? 'status-btn-ky ' : ''}status-btn`">
            {{ item.status === 0 ? '可使用' : item.status_str }}
          </div>
        </div>
      </div>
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

  .ticket-item {
    height: 2.4rem;
    background: url('~/assets/images/my/youhuiquan_bg.png') no-repeat;
    background-size: 100% 100%;
    line-height: 1;
    padding: 0 25px;

    .status-btn {
      width: 1.8666rem;
      height: 0.8rem;
      border-radius: 0.4rem;
      background: rgba(255, 255, 255, 0.1);
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      color: var( --dx-base3-color);
    }

    .status-btn-ky {
      background: linear-gradient(to right, #f4b66d, #fbd8a8);
      color: #252434;
    }
  }
}
</style>
