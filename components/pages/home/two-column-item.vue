<script setup lang="ts">
import type { TwoColumnItem } from '~/types'

const props = defineProps<{
  item: TwoColumnItem
}>()
</script>

<template>
  <div class="mb-1">
    <user-item class="mb-1 px-1" :item="{ ...item, thumb: item.thumb_url }" :is-follow="item.is_follow">
      <template #desc>
        <span class="mr-0.5 rounded-sm bg-mgreen p-0.5 text-sm">{{ item.taggroup_name }}创作者</span>
        <span class="text-base3">{{ $Utils.formatNumber(item.followed_count, 'en') }}粉丝</span>
      </template>
    </user-item>
    <div v-if="item.items?.length" class="grid grid-cols-2 gap-x-1 gap-y-0.5 px-1">
      <video-card v-for="(card, index) in item.items" :key="index" :item="card" />
    </div>
    <dx-empty v-else description="暂无视频" />
  </div>
</template>

<style lang="postcss" scoped>
:deep(.dx-image) {
  height: 110px;
}
</style>
