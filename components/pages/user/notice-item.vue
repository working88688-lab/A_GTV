<template>
  <div class="van-hairline--bottom flex items-center justify-between pb-2">
    <div class="flex items-center">
      <dx-avatar class="!size-5" round v-if="item.thumb" :item="item" alt="" />
      <img class="!size-5" v-else src="~/assets/images/logoBg.png" alt="" />
      <div class="ml-1">
        <div>{{ item.nickname }}</div>
        <div class="text-gray-400">{{ item.description }}</div>
      </div>
    </div>
    <span class="text-gray-400">{{ item.created_text }}</span>
  </div>
</template>

<script setup lang="ts">
import type { MessageItem } from '~/types'
const props = defineProps<{
  item: MessageItem
}>()
</script>
