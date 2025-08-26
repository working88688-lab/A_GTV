<script setup lang="ts">
import type { UserInfo, VideoItem } from '@types'

const __ = useNuxtApp()

const { vlog_nav_find_tag: mv_find_tab, vlog_nav: dy_tab } = useGlobalStore()

const activeTab = ref(getDefaultTab())
const findTab = ref(mv_find_tab?.[0]?.name)

const hasFollow = dy_tab?.find?.(item => item.name === 'follow')

const loading = ref(false)

const params = ref({
  page: 1,
})

function getDefaultTab(): any {
  return dy_tab.find(item => item.default)?.name ?? 1
}

const follow_users_list = ref<UserInfo[]>([])

const follow_mvs_list = ref<VideoItem[]>([])
const rec_users_list = ref<any[]>([])

const isEnd = ref(false)
const isEmpty = ref(false)

const followApi = __.$Api.createApi({
  url: 'api/mvList/vlog_follow',
})

async function refreshList() {
  try {
    if (followApi && hasFollow) {
      isEnd.value = false
      loading.value = true
      params.value.page = 1
      const res = await followApi({
        ...params.value,
      }) as any
      params.value.page += 1

      const { follow_users = [], follow_mvs = [], rec_data: rec_users } = res.data
      console.log('res.data: ', res.data)

      follow_users_list.value = [...follow_users]

      follow_mvs_list.value = [...follow_mvs]
      rec_users_list.value = [...rec_users]

      if (follow_mvs_list.value.length) {
        isEnd.value = follow_mvs.length === 0
        isEmpty.value = follow_mvs_list.value.length === 0
      }
      else {
        isEnd.value = rec_users.length === 0
        isEmpty.value = rec_users_list.value.length === 0
      }
    }
  }
  catch (error) {
    isEnd.value = true
  }
  finally {
    loading.value = false
  }
}
async function fetchList() {
  try {
    if (followApi && hasFollow) {
      loading.value = true
      const res = await followApi({
        ...params.value,
      }) as any
      params.value.page += 1
      const { follow_users = [], follow_mvs = [], rec_data: rec_users = [] } = res.data

      if (follow_users.length && !follow_users_list.value.length) {
        follow_users_list.value = [...follow_users]
      }
      if (follow_mvs.length || follow_mvs_list.value.length) {
        follow_mvs_list.value = [...follow_mvs_list.value, ...follow_mvs]
        isEnd.value = follow_mvs.length === 0
        isEmpty.value = follow_mvs_list.value.length === 0
      }
      else {
        rec_users_list.value = [...rec_users_list.value, ...rec_users]

        isEnd.value = rec_users.length === 0
        isEmpty.value = rec_users_list.value.length === 0
      }
    }
  }
  catch (error) {
    isEnd.value = true
  }
  finally {
    loading.value = false
  }
}

const hideTabs = ref(false)
provide('seekingHandler', (e: 'seeking' | 'auto') => [
  hideTabs.value = e === 'seeking',
])

const { key } = useKeepAlive({
  active() {
    fetchList()
  },
  reset() {
    activeTab.value = getDefaultTab()
  },
})
</script>

<template>
  <div :key="key" class="container">
    <dx-tabs
      v-if="key"
      v-model:active="activeTab"
      fixed
      :class="{
        'is-fixed': activeTab === 'rec',
        'is-hidden': hideTabs,
      }"
      class="tiktok-tabs text-lg"
      center
      theme="line"
    >
      <template #nav-left>
        <dx-link class="!absolute left-1.5 top-1.5" to="/video/publish?type=small">
          <!-- <img class="!h-auto !w-[45px] " src="~/assets/images/home/header/publishIcon.png"> -->
        </dx-link>
      </template>
      <template #nav-right>
        <dx-link
          class="search-btn absolute right-2 top-1 pl-1.5"
          to="/search?_index=1"
        >
          <div class="h-[20px] w-[20px]">
            <img src="~/assets/image-icons/search.png" alt="">
          </div>
        </dx-link>
      </template>

      <van-tab
        v-for="tab in dy_tab"
        v-bind="tab"
      >
        <div
          v-if="tab.name === 'follow'"
          class="h-full tabs-wrapper"
        >
          <dx-list
            :loading="loading"
            :pull-down-refresh="refreshList"
            :pullup="fetchList"
            :is-end="isEnd"
            :is-empty="isEmpty"
          >
            <template v-if="follow_mvs_list.length">
              <dx-x-list v-if="follow_users_list.length" :key="follow_users_list.length">
                <dx-link
                  v-for="item in follow_users_list"
                  :key="item.uid"
                  :to="`/user?uuid=${item.uuid}`"
                  class="w-7 inline-block text-center mx-0.5 "
                >
                  <div class="size-4.5 mx-auto mb-0.5">
                    <dx-image
                      round
                      :src="item.thumb"
                    />
                  </div>
                  <div class="w-full truncate text-sm">
                    {{ item.nickname }}
                  </div>
                </dx-link>
              </dx-x-list>
              <div class="dx-grid-2 mt-1">
                <video-tiktok-item
                  v-for="(item, index) in follow_mvs_list"
                  :key="item.id"
                  :list="follow_mvs_list"
                  api="api/mvList/vlog_follow"
                  :index="index"
                  show-title
                  field-path="data.follow_mvs"
                  :item="item"
                  :params="{
                    page: params.page,
                  }"
                />
              </div>
            </template>
            <div v-else class="grid grid-cols-1 gap-1">
              <div
                v-for="(creator) in rec_users_list"
                :key="creator.uid"
                class="px-1 pb-1"
              >
                <user-item :item="creator">
                  <template #desc>
                    <div class="flex items-center text-sm mt-[2px] text-base3">
                      <div class="mr-1">
                        <span class="text-mblue mr-0.5">{{ $Utils.formatNumber(creator.likes_count) }}</span>点赞
                      </div>
                      <div class="mr-1">
                        <span class="text-mblue mr-0.5">{{ $Utils.formatNumber(creator.videos_count) }}</span>作品
                      </div>
                      <div>
                        <span class="text-mblue mr-0.5">{{ $Utils.formatNumber(creator.followed_count) }}</span>粉丝
                      </div>
                    </div>
                  </template>
                </user-item>
                <div v-if="creator.person_signnatrue">
                  简介：{{ creator.person_signnatrue }}
                </div>

                <dx-x-list v-if="creator.mvs?.length" class="mt-1">
                  <ul class="relative flex items-center text-white text-sm">
                    <li
                      v-for="(video, index) in creator.mvs"
                      :key="video.id"
                      class="w-[102px] mr-1 last:mr-0"
                      tag="li"
                    >
                      <video-tiktok-item
                        :key="video.id"
                        :list="creator.mvs"
                        :item="video"
                        :index="index"
                      />
                    </li>
                  </ul>
                </dx-x-list>
              </div>
            </div>
          </dx-list>
        </div>

        <tiktok-tab
          v-else-if="tab.name === 'rec'"
          api="api/mvList/vlog_rec_list"
          :active="activeTab === 'rec'"
        />

        <div
          v-else
          class="h-full tabs-wrapper"
        >
          <dx-tabs
            v-model:active="findTab"
            line-width="0"
            line-height="0"
            class="first-no-padding"
          >
            <van-tab
              v-for="sortTab in mv_find_tab"
              :key="sortTab.name"
              v-bind="sortTab"
            >
              <dx-hoc-list
                class="dx-grid-2 text-sm"
                api="api/mvList/vlog_find_list"
                :params="{
                  tag: sortTab.name,
                }"
              >
                <template #item="{ item, items, index, page }">
                  <video-tiktok-item
                    :key="item.id"
                    show-title
                    :item="item"
                    :list="items"
                    api="api/mvList/vlog_find_list"
                    :index="index"
                    field-path="data.list"
                    :params="{
                      page: page.page,
                      tag: sortTab.name,
                    }"
                  />
                </template>
              </dx-hoc-list>
            </van-tab>
          </dx-tabs>
        </div>
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style lang="postcss" scoped>
.container {
  background-color: #000;
}
:deep(.tiktok-tabs) {

  & > .van-tabs__wrap {
    --van-tabs-card-height: 62px;
    position: fixed;
    left: auto;
    width: 100%;
    z-index: 99;
    max-width: var(--device-width);
  }

}
/* .tiktok-tabs.is-fixed {

  & > :deep(.van-tabs__wrap) {
    --van-tab-text-color: #fff;
    --van-tabs-bottom-bar-color: #fff;
    --van-tab-active-text-color: #fff;
    color: #fff;

  }
} */

.tiktok-tabs.is-hidden {

& > :deep(.van-tabs__wrap) {
  opacity: 0;
}
}
:deep(.tiktok-tabs > .van-tabs__wrap .van-tab) {
  padding-left: 16px;
  padding-right: 16px;
  margin: 0 5px;
}

.tabs-wrapper {
  padding-top: var(--van-tabs-line-height);
}
</style>
