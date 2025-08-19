<script setup lang="ts">
import VideoItem from '~/components/pages/creator/video-item.vue'
import PostItem from '~/components/pages/post/post-item.vue'
import AudioItem from '~/components/pages/resource/audio-item.vue'
import GameItem from '~/components/pages/resource/game-item.vue'
import NovelItem from '~/components/pages/resource/novel-item.vue'
import SexyPhotoItem from '~/components/pages/resource/sexy-photo-item.vue'
import ScandalousListItem from '~/components/pages/scandalous/scandalous-list-item.vue'
import CartoonItem from '~/components/pages/search/cartoon-item.vue'
import VideoTiktokItem from '~/components/pages/tiktok/video-tiktok-item.vue'

const { key, activeTab } = useKeepAlive({

})

const tabs = [
  {
    title: '长视频',
    tableName: 'longs',
    component: VideoItem,
    className: 'dx-grid-1',
  },
  {
    title: '短视频',
    tableName: 'tiktoks',
    component: VideoTiktokItem,
    className: 'dx-grid-2',
    props: {
      showTitle: true,
    },
    extraProps: (props = {}) => {
      return {
        ...props,
        list: props.items,
      }
    },
  },
  {
    title: '黑料',
    tableName: 'scandalous',
    component: ScandalousListItem,
    className: 'dx-grid-1',
  },
  {
    title: '黄游',
    tableName: 'games',
    component: GameItem,
    className: 'dx-grid-2',
  },

  {
    title: '小说',
    tableName: 'novels',
    component: NovelItem,
    className: 'dx-grid-1',
  },
  {
    title: '漫画',
    tableName: 'comics',
    component: CartoonItem,
    className: 'dx-grid-3',
  },
  {
    title: '色图',
    tableName: 'images',
    component: SexyPhotoItem,
    className: 'dx-grid-3',
  },
  {
    title: '有声',
    tableName: 'audios',
    component: AudioItem,
    className: 'dx-grid-3',
  },
  {
    title: '圈子',
    tableName: 'posts',
    component: PostItem,
    className: 'dx-grid-1',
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
        <dx-record-list :table-name="tab.tableName">
          <template #list="{ items }">
            <div :class="tab.className">
              <component
                :is="tab.component"
                v-for="(item, index) in items"
                :key="item.id"
                :item
                v-bind="{ ...(tab.props || {}),
                          ...(tab.extraProps?.({
                            item, index, items,
                          }) || {}) }"
              />
            </div>
          </template>
        </dx-record-list>
      </van-tab>
    </dx-tabs>
  </div>
</template>
