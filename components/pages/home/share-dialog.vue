<!--
    desc: 分享弹框
    date: 2024.03.28
-->
<script setup lang="ts">
import type { VideoItem } from '@types'
import { useClipboard } from '@vueuse/core'

const props = defineProps<{
  data?: VideoItem
}>()

const emit = defineEmits<{
  'update:show': [e: false]
}>()
const __ = useNuxtApp()
const { copy } = useClipboard({ source: '', legacy: true })

function onCopy() {
  copy(__.$Store.user.u.aff_url_copy)
  __.$Toast('复制成功，快去分享吧')
}
function onShare() {
  __.$Toast('请在本页面截图保存图片')
}

function onClose() {
  emit('update:show', false)
}

onDeactivated(onClose)
</script>

<template>
  <van-popup
    v-bind="$attrs"
    position="bottom"
    :style="{ width: '100%' }"
    class="active-dialog"
    teleport="body"
    @click-overlay="onClose"
  >
    <div class="layer-content">
      <div class="layer-header">
        <img src="~/assets/images/shareTips.png">
        <span>支持汤头条创作者</span>
        <div>
          <div>
            <img :key="data?.member?.thumb" v-lazyLoad="data?.member?.thumb">
          </div>
          <img src="~/assets/images/home/creater.png">
        </div>
      </div>
      <img class="layer-bg" src="~/assets/images/home/layerBg.png">
      <img class="layer-bottom" src="~/assets/images/bottom.png">
      <div class="layer-content-body">
        <p class="layer-content-body-name">
          {{ data?.member.nickname }}
        </p>
        <div class="layer-content-body-identity">
          汤头条官方认证：{{ data?.tags?.join(',') }}达人
        </div>
        <div class="layer-content-body-achieve">
          <span>
            <span>{{ data?.member?.videos_count }}</span>
            视频
          </span>
          <span>
            <span>{{ data?.member?.followed_count }}</span>
            粉丝
          </span>
        </div>
        <div class="layer-content-body-cover">
          <img class="cover-bg" src="~/assets/images/coverBg.png">
          <div class="cover-body">
            <div class="cover">
              <dx-image :src="data?.thumb_cover" />
            </div>
            <div class="cover-info">
              <p>{{ data?.title }}</p>
              <div>
                <span>{{ data?.count_play_str }}</span>
                <span>{{ data?.duration_str }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="layer-content-body-tip">
          <img src="~/assets/images/point.png">
          <p>分享即享用无限免费看片+推广赚钱计划</p>
          <img src="~/assets/images/point.png">
        </div>
        <div class="layer-btnBox mb-1">
          <div class="btn" @click="onCopy">
            复制链接分享
          </div>
          <div class="btn" @click="onShare">
            保存图片分享
          </div>
        </div>
      </div>
      <van-icon name="cross" color="#fff" class="layer-close text-4xl" @click.stop="onClose" />
    </div>
  </van-popup>
</template>

<style lang="less" scoped>
.layer-content {
  position: relative;
  .layer-header {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    bottom: -1.25rem;
    & > img {
      width: 3rem;
      height: auto;
    }
    & > span {
      color: white;
      font-size: 0.35rem;
      margin: 0.3rem 0;
    }
    & > div {
      display: flex;
      flex-direction: column;
      align-items: center;
      & > div {
        width: 1.2rem;
        height: 1.2rem;
        border-radius: 0.6rem;
        border: 2px solid #f4aeaf;
        overflow: hidden;
        position: relative;
        z-index: 1;
      }
      & > img {
        width: 0.5rem;
        height: 0.65rem;
        position: relative;
        z-index: 2;
        top: -0.35rem;
      }
    }
  }
  .layer-close {
    position: absolute;
    right: 0.4rem;
    bottom: 12.67rem;
    width: 0.4rem;
    height: auto;
    z-index: 3;
  }
  .layer-bg {
    width: 10rem;
    height: 12.15rem;
    position: relative;
    z-index: 1;
    margin-bottom: -10px;
  }
  .layer-bottom {
    width: 10rem;
    height: 1rem;
    z-index: 1;
    position: relative;
    margin-bottom: -10px;
  }
  .layer-content-body {
    position: absolute;
    z-index: 3;
    right: 0;
    left: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    .layer-content-body-name {
      max-width: 4.5rem;
      color: var(--dx-title-color);
      font-size: 0.5rem;
      font-weight: bold;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .layer-content-body-identity {
      background-color: #fd9d6d;
      border-radius: 0.4rem;
      color: white;
      font-size: 0.3rem;
      padding: 1px 10px;
      margin: 0.2rem 0 0.4rem;
    }
    .layer-content-body-achieve {
      display: flex;
      align-items: center;
      & > span {
        display: flex;
        align-items: center;
        color: #666;
        font-size: 0.3rem;
        & > span {
          color: #f77d85;
          font-size: 0.5rem;
          font-weight: bold;
          margin-right: 0.15rem;
        }
      }
      & > span:nth-child(1) {
        margin-right: 20px;
      }
    }
    .layer-content-body-cover {
      margin: 0.2rem 0 0;
      position: relative;
      .cover-bg {
        position: relative;
        z-index: 1;
        width: 8.5rem;
        height: 5.95rem;
      }
      .cover-body {
        position: absolute;
        z-index: 2;
        top: 0.8rem;
        right: 1rem;
        bottom: 0.8rem;
        left: 1rem;
        .cover {
          width: 100%;
          height: 100%;
          position: relative;
          z-index: 1;
        }
        .cover-info {
          position: absolute;
          z-index: 2;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background-image: linear-gradient(rgba(0, 0, 0, 0.4), transparent, transparent);
          & > p {
            color: white;
            margin: 0.15rem 0.2rem;
            font-size: 0.35rem;
            max-width: 6.6rem;
            overflow: hidden;
            text-overflow: ellipsis;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
          }
          & > div {
            margin: 0.3rem 0.15rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            span:nth-child(1) {
              color: white;
              font-size: 0.3rem;
            }
            span:nth-child(2) {
              color: white;
              font-size: 0.3rem;
              background-color: rgba(0, 0, 0, 0.5);
              border-radius: 2px;
              padding: 2px 5px;
            }
          }
        }
      }
    }
    .layer-content-body-tip {
      display: flex;
      align-items: center;
      justify-content: center;
      img {
        width: 0.4rem;
        height: auto;
      }
      p {
        color: #f44067;
        font-size: 0.35rem;
        margin: 0 0.4rem;
      }
    }
    .layer-btnBox {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.4rem 0.5rem 1rem;
      width: 10rem;
      div {
        width: 4.25rem;
        display: flex;
        justify-content: center;
        padding: 0.2rem 0;
        border-radius: 0.5rem;
        color: white;
        font-size: 0.45rem;
        background-image: linear-gradient(to right, #f5b653, #f5be53);
        box-shadow: 0 0 5px #ededed;
      }
      div:nth-child(2) {
        background-image: linear-gradient(to right, #ff051c, #ff036d);
      }
    }
  }
}
</style>
