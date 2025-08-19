<script setup lang="ts">
import type { VideoItem } from '~/types'

const __ = useNuxtApp()
const shareDialogVisiable = ref(false)
const shareData = ref()
const smallTitleList = ref<any>([])

const { listData, loading, isEmpty, execute, refresh, isEnd, reset, restData } = useFetchList<VideoItem>({
  api: 'api/topic/feature',
  params: {
    size: 3,
  },
  useRestData: true,
})

const {
  listData: smallListData,
  loading: smallLoading,
  isEmpty: smallEmpty,
  execute: smallExcete,
  refresh: smallRefrsh,
  result: smallResult,
  isEnd: smallEnd,
  reset: resetSmall,
} = useFetchList<VideoItem>({
  api: 'api/topic/small',
  params: {
    size: 3,
  },
  success() {
    smallTitleList.value.push(smallResult.value.data.info)
  },
})

function _smallRefrsh() {
  smallTitleList.value = []
  return smallRefrsh()
}

const group_list = computed(() => {
  return group_list_by_count(listData.value, 3)
})

const group_small_list = computed(() => {
  return group_list_by_count(smallListData.value, 3)
})

const { key, activeTab } = useKeepAlive({
  reset: () => {
    reset()
    resetSmall()
    restData.value = []
    smallTitleList.value = []
    shareData.value = {}
  },

  active() {
    execute()
    smallExcete()
  },
})
</script>

<template>
  <div :key="key" class="container relative">
    <dx-tabs v-model:active="activeTab" center theme="line" gap="8px">
      <template #nav-left>
        <nuxt-icon
          class="!absolute z-10 text-white left-0 top-0 p-1.5 text-4xl"
          name="arrow-left"
          @click="$router.back"
        />
      </template>
      <van-tab title="精选视频">
        <dx-list
          v-model:loading="loading"
          :pullup="execute"
          :is-end="isEnd"
          :is-empty="isEmpty"
          :pull-down-refresh="refresh"
        >
          <div v-for="(group, index) in group_list" :key="index">
            <div class="every-title px-1 py-0.5">
              {{ restData[index]?.info?.title }}
            </div>
            <div class="dx-grid-1">
              <dx-stack-link v-for="item in group" :id="item.id" class="every-item mb-1">
                <dx-cover class="aspect-h-9 aspect-w-16" :poster="item.thumb_cover">
                  <span class="dx-duration">
                    {{ item.duration_str }}
                  </span>
                </dx-cover>
                <div class="mt-0.5 flex items-center justify-between">
                  <div class="flex flex-1 items-center">
                    <dx-avatar class="mr-0.5" :item="item.member" />
                    <div class="every-item-bottom-name">
                      <p>{{ item.title }}</p>
                      <span class="text-base3">{{ item.member?.nickname }}</span>
                    </div>
                  </div>
                  <dx-link to="/share/index" @click.stop>
                    <van-icon
                      class="text-base3"
                      name="share-o"
                      size="0.6rem"
                    />
                  </dx-link>
                </div>
              </dx-stack-link>
            </div>
          </div>
        </dx-list>
      </van-tab>
      <van-tab title="短视频">
        <dx-list
          v-model:loading="smallLoading"
          :pullup="smallExcete"
          :is-end="smallEnd"
          :is-empty="smallEmpty"
          :pull-down-refresh="_smallRefrsh"
        >
          <div v-for="(group, index) in group_small_list" :key="index" class="dx-grid-1 mb-1.5">
            <div class="every-title">
              {{ smallTitleList[index]?.title }}
            </div>
            <div class="grid g grid-cols-3 gap-1.5">
              <video-tiktok-item
                v-for="(item, index) in group"
                :id="item.id"
                :item="item"
                :index="index"
                show-title
                :list="smallListData"
              />
            </div>
          </div>
        </dx-list>
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style lang="postcss" scoped>
.every-title {
  font-size: 18px;
  font-weight: bold;
  text-align: left;
  position: sticky;
  top: -1px;
  left: 0;
  right: 0;
  background-color: var(--dx-base1-color);
  z-index: 3;
}

.every-item-bottom-name {
  p {
    font-size: 0.4rem;
    max-width: 7rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  span {
    font-size: 0.3rem;
  }
}
</style>
