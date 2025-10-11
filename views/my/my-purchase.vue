<script setup lang="ts">
import CartoonItem from '@components/pages/search/cartoon-item.vue'
import VideoItem from '~/components/pages/creator/video-item.vue'
import EpisodesItem from '~/components/pages/home/episodes-item.vue'
import GameItem from '~/components/pages/resource/game-item.vue'
import NovelItem from '~/components/pages/resource/novel-item.vue'
import SexyPhotoItem from '~/components/pages/resource/sexy-photo-item.vue'
import PostsItem from '~/components/pages/user/posts-item.vue'

const { u: user } = useUserStore()

const tabs = [
  {
    api: '/api/chargeVideo/maiguo',
    title: '视频',
    className: 'dx-grid-2',
    params: {
      show_type: 0,
    },
    component: VideoItem,
  },
  // {
  //   api: '/api/topic/my_buy',
  //   title: '剧集',
  //   className: 'dx-grid-2',
  //   params: {
  //   },
  //   props: {
  //     showInfo: false,
  //   },
  //   component: EpisodesItem,
  // },
  {
    api: '/api/image/my_buy',
    title: '色图',
    className: 'dx-grid-2',

    component: SexyPhotoItem,
  },
  {
    api: '/api/community/buy_post',
    title: '帖子',
    className: 'dx-grid-1',
    params: {
      uid: 2,
    },
    component: PostsItem,
  },
  {
    api: 'api/porngame/list_buy',
    title: '黄游',
    className: 'dx-grid-2',

    component: GameItem,
  },
  {
    api: '/api/cartoon/my_buy',
    title: '动漫',
    className: 'dx-grid-2',
    params: {
      uid: 2,
    },
    component: VideoItem,
    extraProps: (props = {}) => {
      const { item } = props as any
      return {
        ...item,
        cover_thumb_url: item.cover_full,
        rating: item.play_count,
      }
    },
  },
  {
    api: 'api/manhua/my_buy',
    title: '漫画',
    className: 'dx-grid-2',
    props: {
      size: 4.15,
    },
    component: CartoonItem,
  },

  {
    api: 'api/story/my_buy',
    title: '小说',
    className: 'dx-grid-1',

    component: NovelItem,
  },
]

const { key, activeTab } = useKeepAlive({
  reset: () => {},
})
</script>

<template>
  <div :key="key" class="container">
    <dx-tabs v-model:active="activeTab" class="first-no-padding" gap="18px">
      <van-tab v-for="tab in tabs" :title="tab.title">
        <dx-hoc-list
          v-if="key"
          :class="tab.className"
          :api="tab.api"
          :is-gtv="true"
          :params="tab.params"
        >
          <!-- v-bind:="tab.mergeProps?.({ items, index, page: page.page })" -->
          <template #item="{ item, items, index }">
            <component
              :is="tab.component"
              v-bind="tab.props"
              :item="
                tab.extraProps?.({
                  item,
                  index,
                  items,
                }) || item
              "
            />
          </template>
        </dx-hoc-list>
      </van-tab>
    </dx-tabs>
  </div>
</template>
