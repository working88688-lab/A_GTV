<script setup lang="ts">
import type { AudioItem } from '~/types'

const props = defineProps<{
  item: AudioItem
}>()
</script>

<template>
  <dx-link class="text-base13" :to="`/audio/detail?id=${item.id}&title=${item.name}`">
    <dx-cover class="aspect-h-5 aspect-w-4" :poster="item.thumbnail">
      <span class="dx-cover-bottom-left dx-duration-bg flex items-center">
        <nuxt-icon class="mr-[2px]" name="headset" />
        {{ $Utils.formatNumber(item.view_count) }}
      </span>
      <span class="dx-cover-bottom-right dx-duration-bg">共{{ item.chapter_count }}集</span>

      <div class="absolute left-0 top-0 text-tiny">
        <span v-if="item.type === 2" class="dx-coin-tag">金币</span>
        <span v-if="item.type === 1" class="dx-vip-tag">VIP</span>
      </div>
    </dx-cover>
    <div class="mt-0.5 truncate">
      {{ item.name }}
    </div>
    <div class="truncate text-sm">
      作者：{{ item.author }}
    </div>
  </dx-link>
</template>

<style scoped></style>
