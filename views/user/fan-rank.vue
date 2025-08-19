<script setup lang="ts">
const __ = useNuxtApp()

const tabs = [
  {
    title: '日榜',
    className: 'dx-grid-1',
    params: {
      size: 10,
      type: 'daily',
    },
  },
  {
    title: '周榜',
    className: 'dx-grid-1',
    params: {
      size: 10,
      type: 'week',
    },
  },

  {
    title: '月榜',
    className: 'dx-grid-1',
    params: {
      size: 10,
      type: 'month',
    },
  },
]

const { key, activeTab } = useKeepAlive({})
</script>

<template>
  <div :key="key" class="container relative">
    <dx-tabs v-model:active="activeTab" line-width="0.5rem" line-height="2px">
      <van-tab v-for="tab in tabs" :title="tab.title">
        <dx-hoc-list
          v-if="key"
          class="pb-2"
          :class="tab.className"
          :show-end="false"
          :pullup="false"
          api="api/club/rank"
          :params="tab.params"
        >
          <template #item="{ item, index, items }">
            <top-three v-if="index === 0 && items.length" class="mt-2" :data="items" />
            <fan-rank-item v-if="index > 2" :key="index" :item="item" :index="index" />
          </template>
        </dx-hoc-list>
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style lang="postcss" scoped>
.icon-back {
  position: absolute;
  top: 12px;
  left: 12px;
}
</style>
