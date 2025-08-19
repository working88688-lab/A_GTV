<script setup lang="ts">
import type { Picture } from '~/types'

const props = defineProps<{
  item: Picture
}>()
</script>

<template>
  <dx-link :to="`/picture/detail?id=${item.id}&title=${item.title}`">
    <dx-cover class="aspect-h-5 aspect-w-4" :poster="item.thumb">
      <span class="dx-cover-bottom-left dx-duration-bg">{{ $Utils.formatNumber(item.view_count) }}观看</span>
      <span class="dx-cover-bottom-right dx-duration-bg">{{ item.works_num }}张</span>

      <div class="absolute left-0 top-0 text-tiny">
        <span v-if="item.is_type === 2" class="dx-coin-tag">金币</span>
        <span v-if="item.is_type === 1" class="dx-vip-tag">VIP</span>
      </div>
    </dx-cover>
    <div class="my-0.5 truncate">
      {{ item.title }}
    </div>
  </dx-link>
</template>

<style scoped></style>
