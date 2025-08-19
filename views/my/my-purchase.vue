<script setup lang="ts">
import VideoCard from '@components/pages/home/video-card.vue'
import ScandalousItem from '@components/pages/scandalous/scandalous-list-item.vue'
import CartoonItem from '@components/pages/search/cartoon-item.vue'
import PostItem from '~/components/pages/post/post-item.vue'
import AudioItem from '~/components/pages/resource/audio-item.vue'
import GameItem from '~/components/pages/resource/game-item.vue'
import NovelItem from '~/components/pages/resource/novel-item.vue'
import SexyPhotoItem from '~/components/pages/resource/sexy-photo-item.vue'
import VideoTiktokItem from '~/components/pages/tiktok/video-tiktok-item.vue'

const tabs = [
  {
    api: 'api/user/getMyGoldMV',
    title: '长视频',
    className: 'dx-grid-2',
    params: {
      mv_type: 2,
    },
    component: VideoCard,
  },
  {
    api: 'api/user/getMyGoldMV',
    title: '短视频',
    className: 'dx-grid-2',
    params: {
      mv_type: 1,
    },
    component: VideoTiktokItem,

    mergeProps: ({ items: list, index, page }) => {
      return {
        list,
        index,
        api: 'api/user/getMyGoldMV',
        params: {
          mv_type: 1,
          page,
        },
        showTitle: true,
      }
    },
  },
  {
    api: 'api/contents/list_buy',
    title: '黑料',
    className: 'dx-grid-1',

    component: ScandalousItem,
  },
  {
    api: 'api/book/list_my_buy',
    title: '漫画',
    className: 'dx-grid-3',
    props: {
      size: 4.15,
    },
    component: CartoonItem,
  },

  {
    api: 'api/porngame/list_buy',
    title: '黄游',
    className: 'dx-grid-2',

    component: GameItem,
  },
  {
    api: '/api/picture/list_buy',
    title: '色图',
    className: 'dx-grid-2',

    component: SexyPhotoItem,
  },
  {
    api: 'api/novel/list_buy',
    title: '小说',
    className: 'dx-grid-1',

    component: NovelItem,
  },
  {
    api: 'api/audio/list_buy',
    title: '有声',
    className: 'dx-grid-2',

    component: AudioItem,
  },
  {
    api: 'api/community/my_posts',
    title: '圈子',
    className: 'dx-grid-1',

    component: PostItem,
    params: {
      is_praise: 2,
    },
  },
]

const { key, activeTab } = useKeepAlive({
  reset: () => {},
})
</script>

<template>
  <div :key="key" class="container">
    <dx-tabs v-model:active="activeTab" class="first-no-padding">
      <van-tab v-for="tab in tabs" :title="tab.title">
        <dx-hoc-list
          v-if="key"
          :class="tab.className"
          :api="tab.api"
          :params="tab.params"
        >
          <template #item="{ item, items, index, page }">
            <component
              :is="tab.component"
              v-bind="tab.props"
              v-bind:="tab.mergeProps?.({ items, index, page: page.page })"
              :item="item"
            />
          </template>
        </dx-hoc-list>
      </van-tab>
    </dx-tabs>
  </div>
</template>
