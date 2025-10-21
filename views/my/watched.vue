<script setup lang="ts">
import VideoItem from '~/components/pages/creator/video-item.vue'
import EpisodesItem from '~/components/pages/home/episodes-item.vue'
import PostItem from '~/components/pages/post/post-item.vue'
import AnimeItem from '~/components/pages/resource/anime-item.vue'
import ComicsItem from '~/components/pages/resource/comics-item.vue'
import GameItem from '~/components/pages/resource/game-item.vue'
import NovelItem from '~/components/pages/resource/novel-item.vue'
import CartoonItem from '~/components/pages/search/cartoon-item.vue'

const { config } = storeToRefs(useGlobalStore())
const { key, activeTab } = useKeepAlive({

})

function changeDomain(url: string) {
  try {
    const urlObj = new URL(url)
    const newDomain = new URL(config.value.img_app_cn).hostname
    urlObj.hostname = newDomain
    return urlObj.toString()
  }
  catch (error) {
    console.error('无效的 URL:', error)
    return url
  }
}

const tabs = [
  {
    title: '视频',
    tableName: 'videos',
    component: VideoItem,
    className: 'dx-grid-2',
    props: {},
    extraProps: (props = {}) => {
      const { item } = props as any
      return { ...item, cover_thumb_url: changeDomain(item.cover_thumb_url) }
    },
  },
  {
    title: '剧集',
    tableName: 'collect',
    component: EpisodesItem,
    className: 'dx-grid-2',
    props: {
      showInfo: false,
      type: 'watched',
      showIcon: true,
    },
    extraProps: (props = {}) => {
      const { item } = props as any
      return { ...item, cover_thumb_url: changeDomain(item.cover_thumb_url) }
    },
  },
  {
    title: '色图',
    tableName: 'images',
    component: ComicsItem,
    className: 'dx-grid-2',
    props: {
      page: 'images',
    },
    extraProps: (props = {}) => {
      const { item } = props as any
      return { ...item, thumb_full: changeDomain(item.thumb_full) }
    },
  },
  {
    title: '帖子',
    tableName: 'posts',
    component: PostItem,
    className: 'dx-grid-1',
    props: {
      bgClass: 'bg-transparent',
    },
    extraProps: (props = {}) => {
      const { item } = props as any
      item.medias.map((it: any) => {
        const { media_url_full, cover_url_full } = it
        media_url_full && (it.media_url_full = changeDomain(media_url_full))
        cover_url_full && (it.cover_url_full = changeDomain(cover_url_full))

        return it
      })

      return { ...item }
    },
  },
  {
    title: '黄游',
    tableName: 'games',
    component: GameItem,
    className: 'dx-grid-2',
    props: {},
    extraProps: (props = {}) => {
      const { item } = props as any
      return { ...item, thumb: changeDomain(item.thumb) }
    },
  },
  {
    title: '动漫',
    tableName: 'cartoon',
    component: AnimeItem,
    className: 'dx-grid-2',
    props: {},
    extraProps: (props = {}) => {
      const { item } = props as any
      return {
        ...item,
        cover_thumb_url: changeDomain(item.cover_full),
        rating: item.play_count,
      }
    },
  },
  {
    title: '漫画',
    tableName: 'comics',
    component: CartoonItem,
    className: 'dx-grid-3',
    props: {},
    extraProps: (props = {}) => {
      const { item } = props as any
      return { ...item, thumb_full: changeDomain(item.thumb_full) }
    },
  },
  {
    title: '小说',
    tableName: 'novels',
    component: NovelItem,
    className: 'dx-grid-3',
    props: {},
    extraProps: (props = {}) => {
      const { item } = props as any
      return { ...item, thumb_full: changeDomain(item.thumb_full) }
    },
  },
] as const
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <dx-tabs
      v-model:active="activeTab"
      class="first-no-padding"
      theme="line"
      shrink
    >
      <van-tab v-for="tab in tabs" :title="tab.title">
        <dx-record-list :table-name="tab.tableName" class="mt-2.2">
          <template #list="{ items }">
            <div :class="tab.className">
              <component
                :is="tab.component"
                v-for="(item, index) in items"
                :key="item.id"
                :item="
                  tab.extraProps?.({
                    item,
                    index,
                    items,
                  }) || item
                "
                v-bind="{
                  ...(tab.props || {}),
                }"
              />
            </div>
          </template>
        </dx-record-list>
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

  :deep(.cursor-pointer) {
    padding: 0 !important;
  }
}
</style>
