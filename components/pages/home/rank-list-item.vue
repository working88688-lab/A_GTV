<script setup lang="ts">
import type { UserInfo } from '~/types'

const props = defineProps<{
  item: UserInfo
  index: number
}>()
</script>

<template>
  <div class="rank-item">
    <div class="rank-item--left">
      <span class="text-xl">{{ index + 1 }}</span>
    </div>
    <div class="mx-1 flex flex-1">
      <dx-avatar rounded class="mr-1" :item="item" />
      <div class="flex flex-col">
        <span class="max-w-16 truncate text-base">{{ item?.nickname }}</span>
        <span class="max-w-16 truncate text-sm text-gray-400">发帖{{ item.video_num }}</span>
      </div>
    </div>
    <dx-btn-follow :attention="item?.is_follow ? 1 : 0" :uid="item?.uuid">
      <template #default="{ text, follow }">
        <dx-button
          :class="{
            active: follow,
          }"
          round
          class="right"
          type="danger"
        >
          {{ text }}
        </dx-button>
      </template>
    </dx-btn-follow>
  </div>
</template>

<style lang="less" scoped>
.rank-item {
  padding: 0 0.29rem;
  display: flex;
  align-items: center;
  height: 1.3rem;
  margin-bottom: 0.64rem;
  // color: var(--dx-title-color);
  .right {
    width: 82px;
    height: 0.7rem;
    display: flex;
    align-items: center;
    font-size: 0.32rem;
    justify-content: center;
  }

  .active {
    width: 82px;
    height: 0.7rem;
    display: flex;
    align-items: center;
    font-size: 0.32rem;
    justify-content: center;
    border: 0;
    background-color: var(--dx-search-tag-bg-color);
  }

  &--left {
    width: 0.746rem;
    text-align: center;
  }
}
</style>
