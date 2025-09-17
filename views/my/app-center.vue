<!--
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-05-22 15:37:00
 * @Description: 应用中心
-->

<script setup lang="ts">
import type { AdItem } from '~/types'
// 类型

interface ListItem {
  id: number
  img_url: string
  title: string
  description: string
  clicked: number
  link_url: string
}
interface LocalState {
  banner: AdItem[]
  apps: ListItem[]
}

/**
 * 当前实例
 */
const __ = useNuxtApp()

const { data: localState, loading } = useGtvFetch<LocalState>({
  api: 'api/system/appcenter',
  immediate: true,
})
</script>

<template>
  <div class="container">
    <dx-list :loading="loading" :is-empty="localState.apps?.length === 0">
      <!-- 轮播开始 start -->

      <dx-swipe :autoplay="4000" :height="125" :num-indicator="false" :list="localState.banner" :stop-propagation="false" />
      <!-- 轮播开始 end -->

      <!-- list start -->
      <div class="user-app-list text-base3" style="pointer-events: auto">
        <div class="px-1.5 pt-[1rem] text-default flex items-center">
          <div class="line" />
          大家都在玩
        </div>
        <div v-for="item in localState.apps" :key="item.id" class="my-1.5 flex-center px-2">
          <div class="h-[60px] w-[60px]">
            <div
              style="
                width: 100%;
                height: 100%;
                display: flex;
                flex-direction: row;
                justify-content: center;
                align-items: center;
                background: transparent;
              "
            >
              <dx-image :src="item.img_url" />
            </div>
          </div>
          <div class="flex-1 overflow-hidden px-1">
            <p class="text-xl font-medium">
              {{ item.title }}
            </p>
            <p class="text-sm app-click">
              {{ item.clicked }}次下载
            </p>
            <p class="truncate text-sm text-base8">
              {{ item.description }}
            </p>
          </div>
          <dx-button
            class="!h-[26px] !w-[60px]"
            round
            @click="__.$Utils.onWinOpen(item.link_url)"
          >
            下载
          </dx-button>
        </div>
      </div>
      <!-- list end -->
    </dx-list>
  </div>
</template>

<style lang="less" scoped>
.container {
  :deep(.van-swipe__indicator--active) {
    width: var(--van-swipe-indicator-size);
  }

  .line {
    height: 0.4rem;
    width: 2px;
    background: #0079ff;
    margin-right: 0.133rem;
  }

  .app-click {
    color: rgba(255, 255, 255, 0.5);
  }
}
</style>
