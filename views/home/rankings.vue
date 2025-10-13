<script setup lang="ts">
import { Rankings } from '~/types'

const __ = useNuxtApp()
const route = useRoute()
const tabList = [
  {
    title: '热门榜',
    name: Rankings.GV,
    id: 1,
    api: '/api/ranking/gv',
  },
  {
    title: '剧集榜',
    name: Rankings.TV,
    id: 2,
    api: '/api/ranking/topic',
  },
  {
    title: '达人榜',
    name: Rankings.USER,
    id: 3,
    api: '/api/ranking/profit',
  },
]
const subTabList = [
  {
    title: '日榜',
    id: 1,
    type: 'day',
  },
  {
    title: '周榜',
    id: 2,
    type: 'week',
  },
  {
    title: '月榜',
    id: 3,
    type: 'month',
  },
]
const activeSubTab = ref<Record<string, string>>({
  [Rankings.GV]: subTabList[0].type,
  [Rankings.TV]: subTabList[0].type,
  [Rankings.USER]: subTabList[0].type,
})

const { key, activeTab } = useKeepAlive({
  reset() {
    activeSubTab.value = {
      [Rankings.GV]: subTabList[0].type,
      [Rankings.TV]: subTabList[0].type,
      [Rankings.USER]: subTabList[0].type,
    }
    activeTab.value = Rankings.TV as unknown as number
  },
  active() {
    activeTab.value = (route.query.type || Rankings.TV) as unknown as number
  },
})
</script>

<template>
  <div :key="key" class="container relative">
    <dx-tabs
      v-if="key"
      v-model:active="activeTab"
      theme="line"
      gap="15px"
    >
      <van-tab
        v-for="tab in tabList"
        :key="tab.name + tab.id"
        :title="tab.title"
        :name="tab.name"
      >
        <dx-tabs
          v-model:active="activeSubTab[tab.name]"
          class="rank-tab mt-2.2"
          theme="button"
          shrink
          gap="18px"
        >
          <van-tab
            v-for="sub in subTabList"
            :key="sub.type + sub.id"
            :title="sub.title"
            :name="sub.type"
          >
            <page-rankings :tab-type="tab.name" :sub-type="sub.type" :api="tab.api" />
          </van-tab>
        </dx-tabs>
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style lang="less" scoped>
.rank-tab {
  :deep(.van-tabs__wrap) {
    .van-tabs__nav {
      width: 225px;
      height: 30px;
      margin: 0 auto;
      display: flex;
      padding: 0;
      border-radius: 15px;
      background-color: var(--dx-base10-color);

      .van-tab {
        flex: 1;
        height: 100%;
        padding: 0;

        .van-tab__text {
          font-size: 13px;
        }
      }
      .van-tab--active {
        border-radius: 15px;
        transform: scale(1);
        background: var(--dx-primary-color);
        color: var(--van-text-color);
      }
    }
  }
}
</style>
