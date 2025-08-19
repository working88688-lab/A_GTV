<!--
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-10-23 16:15:16
 * @Description: 黑料
-->

<script setup lang="ts">
import type { TabItem } from '~/types'

import { navigate } from '@utils/helper'

const { activeTab, duration, updateActiveTab } = useActiveTab({
  key: 'current',
})

const { data, loading } = useMyFetch< TabItem[]>({
  api: 'api/contents/list_category',
  immediate: true,
  success() {
    updateActiveTab(data.value)
  },
})
</script>

<template>
  <div class="container">
    <dx-link class="flex mx-1.5 mt-1 search-input" to="/search?_index=2">
      <span class="text-base4">母子 父女 换妻 孕妇</span>
      <div
        class="ml-auto"
      >
        <div class="h-[20px] w-[20px]">
          <img src="~/assets/image-icons/search.png" alt="">
        </div>
      </div>
    </dx-link>
    <div class="scroll-container">
      <dx-spin v-show="loading" size="0.6rem" class="my-2 text-center" />
      <dx-tabs v-model:active="activeTab" class="my-tabs" :duration="duration">
        <van-tab v-for="(item,index) in data" :title="item.name">
          <dx-hoc-list
            v-if="Math.abs(activeTab - index) <= 3"
            class="grid grid-cols-1 gap-1 px-1"
            :api="item.api_list"
            :params="{ ...item.params_list, size: 12 }"
          >
            <template #header="{ data }">
              <dx-ads :list="data?.banner" />

              <dx-notice-bar v-show="data?.run_light" :text="data?.run_light" />
              <div v-if="item.mid === 0 && data?.mid_conf" class="flex justify-around gap-1">
                <dx-link v-for="(_item,) in data.mid_conf" :to="navigate(_item.type)" class="flex-col-center flex-1 icon-item">
                  <div class="h-3.5 w-3.5 rounded-full">
                    <dx-image :src="_item.icon" />
                  </div>
                  <div class="my-0.5">
                    {{ _item.title }}
                  </div>
                </dx-link>
              </div>
            </template>
            <template #item="{ item }">
              <scandalous-list-item :key="item.id" :item="item" />
            </template>
          </dx-hoc-list>
        </van-tab>
      </dx-tabs>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.icon-item {
  width: 82px;
}
.my-tabs {
  :deep(.van-tabs__nav) {
    padding-left: 0;
    padding-right: 0;
  }
}

.search-input {
  background: linear-gradient(to right, #2f1f24, #412a3d);
  border-radius: 50px;
  padding: 6px 12px;
}
</style>
