<script setup lang="ts">
import type { Game } from '~/types'

const props = defineProps<{
  item: Game
}>()
</script>

<template>
  <dx-link :to="`/game/detail?id=${item.id}&title=${item.name}`">
    <dx-cover class="aspect-h-9 aspect-w-16" :poster="item.thumb">
      <!-- <div class="absolute left-0 top-0 text-tiny">
        <span v-if="item.type === 1" class="dx-coin-tag">金币</span>
        <span v-if="item.type === 2" class="dx-vip-tag">VIP</span>
      </div> -->
    </dx-cover>
    <div class="my-0.5 truncate">
      {{ item.name }}
    </div>
    <div v-if="item?.tags" class="flex mb-0.5 text-sm text-base3 gap-0.5">
      <dx-tag
        v-for="(el, index) in item.tags.split(',')"
        :key="index"
        :text="el"
        symbol=""
        class="!rounded-[4px] !px-[5px] !m-0"
      />
    </div>
    <div class="flex items-center justify-between text-sm text-base3">
      <span>{{ $Utils.formatNumber(item.like_count) }}点赞</span>

      <span>{{ $Utils.formatNumber(item.buy_fake) }}解锁</span>
    </div>
  </dx-link>
</template>

<style scoped></style>
