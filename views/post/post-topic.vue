<script setup lang="ts">
import type { TopicItem } from '~/types'

const { post_sort_tab } = useGlobalStore()
const { cryptoImage } = useImageCrypto()
const __ = useNuxtApp()
const banner_bg = ref('')
const route = useRoute()

const { data, execute, loading } = useMyFetch<{
  topic: TopicItem
}>({
  api: __.$Api.createApi({ url: 'api/community/topic_detail', method: 'post' }),
})

const { key, activeTab } = useKeepAlive({
  reset() {
    banner_bg.value = ''
    // @ts-ignore
    data.value = {}
  },
  async active() {
    execute({
      topic_id: route.query.id,
    }).then(() => {
      cryptoImage(data.value.topic.bg_thumb).then((_val) => {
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
            <h1 class="text-default">
              {{ data.topic?.name }}
            </h1>
            <div class="my-1 text-sm">
              <span class="mr-1">浏览器 {{ $Utils.formatNumber(data.topic?.view_num || 0) }}</span>
              <span>帖子{{ $Utils.formatNumber(data.topic?.post_num || 0) }}</span>
            </div>
            <div class="text-sm text-[#cbcbcb] line-clamp-2">
              {{ data.topic?.intro }}
            </div>
          </div>
          <dx-btn-like
            :id="data.topic?.id"
            class="flex-shrink-0"
            :use-toast="false"
            :like="data.topic?.is_follow === 1"
            api="api/community/follow_topic"
            align="row"
            id-key="topic_id"
          >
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
      <dx-tabs
        v-if="key"
        v-model:active="activeTab"
        theme="line"
        class="post-tabs first-no-padding"
        sticky
        offset-top="1.33333rem"
      >
        <van-tab v-for="item in post_sort_tab" :key="item.name" v-bind="item">
          <dx-hoc-list
            v-if="key"
            class="dx-grid-1"
            :list-props="{ disabledRefresh: scrollTop > 0 }"
            api="api/community/list_topic_post"
            :params="{ tag: item.name, topic_id: route.query.id, size: 12 }"
            fields="posts"
            :fetch-options="{ usePageSize: true }"
          >
            <template #item="{ item }">
              <post-item :key="item.id" :item />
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
