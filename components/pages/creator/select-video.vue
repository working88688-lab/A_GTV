<template>
  <dx-stack-link :id="props.item.id" :list="list" @click="onClick" :is-link="props.type !== 'select'">
    <div class="search-videoItem">
      <div v-if="type === 'delete'" class="delete_btn" @click.stop="onDelete">
        <img src="~/assets/images/delete.png" />
      </div>
      <div v-if="type === 'select'" class="select_btn">
        <img :src="isSelect ? selectIcon : unselectIcon" />
      </div>
      <div class="search-videoCover">
        <dx-cover class="aspect-h-9 aspect-w-16" :poster="item.thumb_cover">
          <div v-if="item.mv_type === 1" class="is_small">小视频</div>
          <span class="dx-duration">
            {{ item.duration_str }}
          </span>
        </dx-cover>
      </div>

      <div class="search-videoInfo">
        <p class="line-clamp-2 text-white">{{ item.title }}</p>
        <div class="text-base3">
          <span class="truncate">{{ item.nickname }}</span>
          <span>{{ item.count_play_str }}</span>
        </div>
      </div>
    </div>
  </dx-stack-link>
</template>

<script setup lang="ts">
import type { VideoItem } from '~/types'

import selectIcon from '~/assets/images/icon_select.png'
import unselectIcon from '~/assets/images/icon_unselect.png'

const props = defineProps<{
  item: VideoItem
  type?: string
  isSelect?: boolean
  list?: VideoItem[]
}>()

const emit = defineEmits<{
  select: [e: VideoItem]
  delete: [e: VideoItem]
}>()

const onSelect = () => {
  emit('select', props.item)
}

const onDelete = () => {
  emit('delete', props.item)
}

const onClick = () => {
  if (props.type === 'select') {
    onSelect()
  }
}
</script>

<style lang="postcss" scoped>
.search-videoItem {
  padding: 0.2rem 0.3rem 0.3rem;
  display: flex;
  align-items: center;
  position: relative;
  .select_btn {
    width: 15px;
    height: 15px;
    margin-right: 12px;
  }
  .delete_btn {
    position: absolute;
    right: 0.32rem;
    bottom: 0.12rem;
    padding: 4px;
    img {
      width: 17px;
      height: 15px;
    }
  }
  .search-videoCover {
    width: 4.28rem;
    position: relative;

    .is_small {
      position: absolute;
      top: 0.12rem;
      left: 0.12rem;
      z-index: 2;
      color: #ffffff;
      font-size: 0.3rem;
      background-color: rgba(0, 0, 0, 0.5);
      padding: 2px 5px;
      border-radius: 2px;
    }
  }

  .search-videoInfo {
    margin-left: 0.2rem;
    display: flex;
    flex: 1;
    flex-direction: column;
    padding-top: 0.2rem;

    p {
      font-size: 0.4rem;
      line-height: 0.7rem;
    }

    div {
      display: flex;
      align-items: center;
      font-size: 0.35rem;

      span:nth-child(1) {
        margin-right: 0.2rem;
        display: inline-block;
        max-width: 2.4rem;
      }
    }
  }
}
</style>
