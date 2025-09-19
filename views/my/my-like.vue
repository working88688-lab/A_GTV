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
    api: '/api/users/likes',
    title: '视频',
    className: 'dx-grid-2',
    params: {
      uid: user.uid,
    },
    component: VideoItem,
  },
  {
    api: '/api/usertopic/like_topic',
    title: '剧集',
    className: 'dx-grid-2',
    params: {
      uid: user.uid,
    },
    props: {
      showInfo: false,
    },
    component: EpisodesItem,
  },
  {
    api: '/api/image/my_liking',
    title: '色图',
    className: 'dx-grid-2',
    props: {
      size: 4.15,
    },
    component: SexyPhotoItem,
  },
  {
    api: '/api/community/favorit_post',
    title: '帖子',
    className: 'dx-grid-1',
    params: {
    },
    component: PostsItem,
  },
  {
    api: '/api/porngame/list_like',
    title: '黄油',
    className: 'dx-grid-2',
    component: GameItem,
  },
  {
    api: '/api/cartoon/like_list',
    title: '动漫',
    className: 'dx-grid-2',
    params: {
    },
    component: VideoItem,
  },
  {
    api: 'api/manhua/my_liking',
    title: '漫画',
    className: 'dx-grid-2',
    component: CartoonItem,
  },
  {
    api: 'api/story/my_liking',
    title: '小说',
    className: 'dx-grid-1',
    component: NovelItem,
    params: {
    },
  },
]

const { key, activeTab } = useKeepAlive({
  reset: () => {},
})
</script>

<template>
  <div :key="key" class="container">
    <dx-tabs v-model:active="activeTab" theme="line" class="first-no-padding">
      <van-tab v-for="tab in tabs" :title="tab.title">
        <dx-hoc-list
          v-if="key"
          :class="tab.className"
          :api="tab.api"
          :is-gtv="true"
          :params="tab.params"
          class="mt-2.2"
        >
          <template #item="{ item }">
            <component
              :is="tab.component"
              v-bind="tab.props"
              :item="item"
            />
          </template>
        </dx-hoc-list>
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style lang="less" scoped>
.container {

  .hot-item {
    width: 100%;

    :deep(.hot-title) {
      color: var(--dx-base13-color);
      font-size: 14px;
    }
  }

  :deep(.van-tab) {
    padding: 0 16px;
  }

  :deep(.dx-grid-1),
  :deep(.dx-grid-2) {
    padding-left: 16px;
    padding-right: 16px;
  }
}
</style>
