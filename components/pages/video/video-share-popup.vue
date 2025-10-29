<script setup lang="ts">
import type { VideoItem } from '~/types';

const props = withDefaults(defineProps<{
  row: VideoItem
}>(), {})

const emit = defineEmits<{
  'update:show': [e: boolean]
}>()

const { u: user } = storeToRefs(useUserStore())

function onClose() {
  emit('update:show', false)
}

useDeactivated(onClose)

console.log(props.row);

</script>

<template>
  <van-popup
    close-on-click-overlay
    :lock-scroll="false"
    round
    v-bind="$attrs"
    @click-overlay="onClose"
  >
    <div class="share_video_box">
      <div class="share_video_content_box">
        <div class="video_thumb">
          <img class="play_icon" src="~/assets/images/play.png" alt="">
          <dx-image :src="row.cover_thumb_url" />
        </div>
        <div class="video_title">{{ row.title }}</div>
        <p class="flex text-sm mb-1.5">
          下载地址：
          <span class="text-primary">{{ user.share_url }}</span>
        </p>
        <div class="flex justify-between">
          <div class="qrcode_box">
            <dx-qrcode :value="user.share_url" :full="true"/>
          </div>
          <div class="right_btn_list">
            <dx-btn-share
              class="click_btn"
              copy-text="user.share_text"
              @click="onClose"
            >
              复制链接
            </dx-btn-share>
            <dx-btn-share tag="share" class="click_btn">
              保存图片
            </dx-btn-share>
          </div>
        </div>
        <p class="mt-1.5 text-sm text-center">扫描二维码下载APP立即观看</p>
      </div>
    </div>
  </van-popup>
</template>

<style lang="less" scoped>
.share_video_box {
  width: 8rem;
  padding: 0.32rem;
  background: #181920;
  border-radius: 0.32rem;

  .share_video_content_box {
    padding: 0.32rem;
    border-radius: 0.32rem;
    border: 1px solid rgba(255, 255, 255, 0.5);

    .video_thumb {
      width: 100%;
      height: 3.733rem;
      border-radius: 0.133rem;
      overflow: hidden;
      position: relative;
      margin: 0.32rem 0;

      .play_icon {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 1.066rem;
        height: 1.066rem;
        transform: translate(-50%, -50%);
      }
    }

    .video_title {
      color: rgba(255, 255, 255, 0.7);
      font-size: 0.4rem;
      padding: 0.32rem 0;
      display: -webkit-box;
      line-height: 1.4;
      height: 1.5rem;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .qrcode_box {
      width: 3.2rem;
      height: 3.2rem;
      padding: 0.133rem;
      background: #ffffff;
      border-radius: 0.08rem;
    }

    .right_btn_list {
      height: 3.2rem;
      flex: 1;
      overflow: hidden;
      margin-left: 0.32rem;
      display: flex;
      flex-direction: column;
      justify-content: space-evenly;

      .click_btn {
        width: 3.2rem;
        height: 0.8rem;
        border-radius: 0.4rem;
        color: #ffffff;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        font-size: 0.32rem;
        background: #2070ff;
      }
    }
  }
}
</style>
