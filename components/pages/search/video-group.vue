<script setup lang="ts">
import type { VideoItem } from '~/types'

const props = defineProps<{
  data: VideoItem
}>()

const __ = useNuxtApp()
</script>

<template>
  <div class="search-styleItem">
    <div class="style_item_box">
      <div class="style_item_title flex_row" @click="__.$NavigateTo(`/discovery/tag?id=${data.id}&title=${data.name}`)">
        <span>{{ data.name }}</span>
        <van-icon name="arrow" />
      </div>
      <span>共{{ data.data.total }}个视频</span>
    </div>
    <dx-x-list>
      <div class="small_video_list">
        <dx-stack-link v-for="(item, index) in data.data.list" :id="item.id" :key="index" class="video_info_box">
          <div class="video_thumb">
            <img class="play_icon" src="~/assets/images/startPlay.png">
            <dx-image :src="item.thumb_cover" />
          </div>
          <p class="van-ellipsis">
            {{ item.title }}
          </p>
        </dx-stack-link>
      </div>
    </dx-x-list>
  </div>
</template>

<style lang="less" scoped>
.search-styleItem {
  width: 100%;

  .style_item_box {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 0.32rem;
    color: #878799;

    .style_item_title {
      font-size: 0.426rem;
      color: #333333;

      img {
        height: 0.32rem;
        margin-left: 0.13rem;
      }
    }
  }

  .small_video_list {
    display: flex;
    flex-direction: row;
    align-items: center;
    padding-left: 0.32rem;
    flex-wrap: nowrap;

    .video_info_box {
      width: 3.226rem;
      margin-right: 0.26rem;

      &:last-child {
        margin-right: 0;
      }
    }

    .video_thumb {
      width: 100%;
      height: 2.32rem;
      border-radius: 0.13rem;
      margin-bottom: 0.26rem;
      position: relative;

      .play_icon {
        width: 0.8rem;
        height: 0.8rem;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
      }
    }

    font-size: 0.346rem;
    color: #333333;
  }
}
</style>
