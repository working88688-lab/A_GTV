<script setup lang="ts">
import type { TopicItem } from '~/types'

const { post_sort_tab } = useGlobalStore()
const __ = useNuxtApp()
const banner_bg = ref<string | Blob>('')
const route = useRoute()

const { data, execute, loading } = useMyFetch<TopicItem>({
  api: __.$Api.createGtvApi({ url: 'api/community/topic_detail', method: 'post' }),
})

const { key, activeTab } = useKeepAlive({
  reset() {
    banner_bg.value = ''
    data.value = {} as unknown as TopicItem
  },
  async active() {
    execute({
      topic_id: route.query.id
    }).catch(e => console.warn(e))
  },
})

</script>

<template>
  <dx-page :key="key" :loading="loading" scroll-title :scroll-opacity="false">
    <template #default="{ scrollTop }">
      <div
        class="post-topic-header px-1"
      >
        <div class="flex items-center">
          <dx-image class="!w-[60px] !h-[60px] rounded-sm" :src="data.bg_thumb_full" />
          <div class="ml-1 flex-1">
            <h1 class="text-default">
              {{ data?.name }}
            </h1>
            <div class="mt-1 text-sm">
              <span>帖子{{ $Utils.formatNumber(data?.post_num || 0) }}</span>
              <span class="mx-1">|</span>
              <span>{{ $Utils.formatNumber(data?.follow_num || 0) }}人加入</span>
            </div>
          </div>
          <dx-btn-like
            :id="data?.id"
            class="flex-shrink-0 ml-[auto]"
            :use-toast="false"
            :like="data?.is_follow === 1"
            api="/api/community/toggle_follow_topic"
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
        <div class="py-2 text-sm text-[#eeeeee] line-clamp-3">
          {{ data?.intro }}
        </div>
      </div>
      <dx-tabs
        v-if="key"
        v-model:active="activeTab"
        theme="line"
        class="post-tabs first-no-padding pt-2 bg-base2 rounded-t-lg"
        sticky
        offset-top="1.33333rem"
      >
        <van-tab v-for="item in post_sort_tab" :key="item.name" v-bind="item">
          <dx-hoc-list
            v-if="key"
            class="dx-grid-1"
            :list-props="{ disabledRefresh: scrollTop > 0 }"
            api="/api/community/list_post_by_topic_id"
            :params="{ tag: item.name, topic_id: route.query.id, size: 12 }"
            fields="post"
            is-gtv
            :fetch-options="{ usePageSize: true }"
          >
            <template #item="{ item }">
              <post-item :key="item.id" bg-class="bg-base2" :item />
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
    background-color: var(--dx-base2-color);
  }
}

.post-topic-header {
  width: 100%;
  padding-top: calc(var(--van-nav-bar-height) + 2px);
  position: relative;
  background: rgba(0,0,0,.6);
}

.first-no-padding {
  :deep(.van-tab:first-child) {
    margin-left: -8px;
  }
}
</style>
