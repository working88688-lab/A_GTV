<script setup lang="ts">
import type { CateItem } from '~/types'

const { post_sort_tab } = useGlobalStore()
const { cryptoImage } = useImageCrypto()
const __ = useNuxtApp()
const banner_bg = ref('')
const route = useRoute()

const display_type = ref('grid')

const { data, execute, loading } = useMyFetch<{
  info: CateItem
}>({
  api: 'api/tab/element_detail',
})

const { key, activeTab } = useKeepAlive({
  reset() {
    banner_bg.value = ''
  },
  async active() {
    execute({
      id: route.query.id,
    })
      .then(() => {
        cryptoImage(data.value.info.bg_img).then((_val) => {
          console.log('_val: ', _val)
          banner_bg.value = _val
        })
      })
  },
})

const bannerStyle = computed(() => {
  return banner_bg.value
    ? {
        backgroundImage: `url(${banner_bg.value})`,
      }
    : undefined
})
</script>

<template>
  <dx-page :key="key" :loading="loading" scroll-title>
    <template #default="{ scrollTop }">
      <div
        class="post-topic-header px-1"
        :style="bannerStyle"
      >
        <div class="relative z-[1] flex">
          <div class="mr-3 flex-1">
            <div class="flex">
              <dx-image v-if="data.info?.icon" class="mr-0.5 !size-4.5 rounded" :src="data.info?.icon" />
              <div>
                <h1 class="text-normal mb-0.5">
                  {{ data.info?.title }}
                </h1>
                <div class="text-sm">
                  <span class="mr-1">作品数 {{ $Utils.formatNumber(data.info?.work_num || 0) }}</span>
                  <span>收藏{{ $Utils.formatNumber(data.info?.favorites_num || 0) }}</span>
                </div>
              </div>
            </div>
            <div class="line-clamp-2 mt-0.5 text-base">
              {{ data.info?.sub_title }}
            </div>
          </div>
          <dx-btn-like :id="data.info?.id" class="flex-shrink-0" :use-toast="false" :like="data.info?.is_follow === 1" api="api/tab/follow_element" align="row">
            <template #icon="{ isLike }">
              <dx-button
                :color="isLike ? 'var(--dx-gray-color)' : undefined"
                class="!h-[30px] !w-[60px] whitespace-nowrap !text-sm"
              >
                {{ isLike ? '已关注' : '+ 关注' }}
              </dx-button>
            </template>
            <template #default>
              {{ '\u200B' }}
            </template>
          </dx-btn-like>
        </div>
      </div>
      <dx-tabs v-if="key" v-model:active="activeTab" class="post-tabs first-no-padding" sticky offset-top="1.33333rem">
        <template #nav-right>
          <dx-change-display
            v-model="display_type"
            class="sticky right-0 z-10 bg-base6 py-1 pl-1 text-2xl text-base5"
          />
        </template>
        <van-tab v-for="item in post_sort_tab" :key="item.name" v-bind="item">
          <dx-hoc-list
            v-if="key"
            :class="display_type === 'grid' ? 'dx-grid-2' : 'dx-grid-1'"
            :list-props="{ disabledRefresh: scrollTop > 0 }"
            api="api/tab/list_element_mv"
            :params="{ sort: item.name, id: route.query.id, size: 12 }"
            fields="posts"
            :fetch-options="{ usePageSize: true }"
          >
            <template #item="{ item }">
              <video-card :key="item.id" :show-comment="false" :item="item" />
            </template>
          </dx-hoc-list>
        </van-tab>
      </dx-tabs>
    </template>
  </dx-page>
</template>

<style lang="postcss" scoped>
.post-tabs {
  :deep(.van-tabs__wrap) {
    background-color: var(--dx-container-color);
  }
}

.post-topic-header {
  width: 100%;
  height: 160px;
  background-repeat: no-repeat;
  background-size: cover;

  padding-top: calc(var(--van-nav-bar-height) + 2px);
  position: relative;

  background-position: center;

  &::before {
    position: absolute;
    background-color: rgba(0, 0, 0, 0.5);
    content: '';
    display: block;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
  }
}

.first-no-padding {
  :deep(.van-tab:first-child) {
    margin-left: -8px;
  }
}
</style>
