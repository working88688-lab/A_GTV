<script setup lang="ts">
const props = defineProps<{
  api?: string
  tabs?: any
}>()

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
      type: 'weekly',
    },
  },

  {
    title: '月榜',
    className: 'dx-grid-1',
    params: {
      size: 10,
      type: 'monthly',
    },
  },
]

const activeTab = ref(0)
</script>

<template>
  <div class="container relative">
    <dx-tabs v-model:active="activeTab" line-width="0.5rem" line-height="2px">
      <template v-if="props.tabs">
        <van-tab v-for="tab in props.tabs" :title="tab.title">
          <dx-hoc-list
            class="pb-2"
            :class="tab.className"
            :show-end="false"
            :pullup="false"
            :api="tab.api"
          >
            <template #item="{ item, index, items }">
              <top-three v-if="index === 0 && items.length" class="mt-2" :data="items">
                <template #item1="{ item }">
                  <slot name="top1" :item />
                </template>
                <template #item2="{ item }">
                  <slot name="top2" :item />
                </template>
                <template #item3="{ item }">
                  <slot name="top3" :item />
                </template>
              </top-three>
              <fan-rank-item v-if="index > 2" :key="index" :item="item" :index="index">
                <template #item>
                  <slot name="header" :item />
                </template>
                <template #right>
                  <slot name="right" :item />
                </template>
              </fan-rank-item>
            </template>
          </dx-hoc-list>
        </van-tab>
      </template>
      <van-tab v-for="tab in tabs" v-else :title="tab.title">
        <dx-hoc-list
          class="pb-2"
          :class="tab.className"
          :show-end="false"
          :pullup="false"
          :api="props.api || ''"
          :params="tab.params"
        >
          <template #item="{ item, index, items }">
            <top-three v-if="index === 0 && items.length" class="mt-2" :data="items">
              <template #item1="{ item }">
                <slot name="top1" :item />
              </template>
              <template #item2="{ item }">
                <slot name="top2" :item />
              </template>
              <template #item3="{ item }">
                <slot name="top3" :item />
              </template>
            </top-three>
            <fan-rank-item v-if="index > 2" :key="index" :item="item" :index="index">
              <template #item>
                <slot name="header" :item />
              </template>
              <template #right>
                <slot name="right" :item />
              </template>
            </fan-rank-item>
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
