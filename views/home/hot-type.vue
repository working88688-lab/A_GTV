<script setup lang="ts">
import type { BannerItem, HotTypeIcon } from '~/types'
import { get as _get } from 'lodash-es'

const affect = ref(false)
const banners = ref<BannerItem[]>([])
const icons = ref<HotTypeIcon[]>()
const body = ref<any>({
  name: '',
  icon: '',
  item: [],
})

const { listData, loading, refresh, isEmpty, isEnd, result, execute } = useFetchList<any>({
  api: '/api/tabnew/list_discovery',
  params: {
    size: 20,
  },
  success() {
    if (result.value.data?.banner?.length) {
      banners.value = result.value.data.banner
    }
    if (result.value.data?.icon?.length) {
      icons.value = result.value.data.icon
    }
    if (!body.value.name) {
      body.value = {
        ..._get(result.value.data, 'body', {}),
      }
    }
  },
  immediate: true,
  fields: 'body.item',
  // startRefreshEmptyData: true,
})

function onTap(item: HotTypeIcon) {
  console.log(item)
}
</script>

<template>
  <div class="container">
    <dx-list-view
      ref="list"
      :list-props="{
        loading,
        isEnd,
        pullDownRefresh: refresh,
        pullup: execute,
        showEnd: false,
        isEmpty: false,
      }"
      :has-tabs="false"
      :is-empty="isEmpty"
      :is-end="isEnd"
      :loading="affect"
    >
      <template #header>
        <!-- 广告 -->
        <dx-ads v-if="banners.length" class="mt-2.1 px-2.2" :list="banners" />

        <!-- 明星创作者 -->
        <div v-if="icons?.length" class="grid grid-cols-2 gap-x-[13px] gap-y-1 px-2.2">
          <dx-link
            v-for="item in icons"
            :key="item.api"
            class="flex-center rounded-[8px] overflow-hidden"
            :to="`/tag?_type=find&title=${item.name}&api=${item.api}&has_sort=${item.has_sort}&${format_url_params(item.params)}`"
          >
            <div class="h-[50px] w-[170px]">
              <dx-image no-bg :src="item.icon" />
            </div>
          </dx-link>
        </div>
      </template>

      <!-- 发现精彩 -->
      <template #list>
        <div class="mt-2.5 px-2.2">
          <div class="sticky -top-[1px] z-10 -mr-1 flex items-center">
            <h2 class="text-normal">
              {{ body.name }}
            </h2>
          </div>
          <div class="relative z-[2] grid grid-cols-3 gap-1 mt-[8px]">
            <dx-link
              v-for="(item, index) in listData"
              :key="index"
              :to="`/tag?_type=discover&title=${item.name}&tag=${item.name}&has_sort=1`"
              class="cover-item relative"
            >
              <dx-image no-bg :src="item.img_url_full" />
              <div class="translate-50 absolute left-1/2 top-1/2 z-10 w-full whitespace-nowrap text-center text-white">
                <div class="w-full truncate px-1 text-2xl">
                  {{ item.name }}
                </div>
                <div class="text-sm">
                  {{ $Utils.formatNumber(item.works_num) }}部
                </div>
              </div>
            </dx-link>
          </div>
        </div>
      </template>
    </dx-list-view>
  </div>
</template>

<style lang="less" scoped>
.cover-item {
  width: 110px;
  height: 110px;
  border-radius: 4px;
  overflow: hidden;
  &:after {
    content: '';
    display: block;
    position: absolute;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.4);
  }
}
</style>
