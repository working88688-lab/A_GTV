<script setup lang="ts">
import type { BaseCard, StoryData } from '@types'

const props = withDefaults(defineProps<{
  item: BaseCard | StoryData
  page?: string
  lines?: boolean
}>(), {
  lines: true,
  page: 'comics',
})
</script>

<template>
  <nuxt-link class="graphic-information-common" :to="`/post/picture?id=${item.id}`">
    <dx-cover class="aspect-w-3 aspect-h-4" :poster="props.item?.thumb_full">
      <dx-pay-type
        :coins="item.coins"
        class="absolute right-0.5 top-0.5"
      />
      <div v-if="props.page !== 'images'" class="absolute z-10 bg-morange pl-1 pr-0.5 py-[2px] text-white text-tiny rounded-s-lg right-0 bottom-0.5">
        {{ item.is_finish ? '已完结' : '连载中' }}
      </div>
    </dx-cover>
    <div :class="[props.lines ? 'line-clamp-2' : 'truncate']">
      {{ props.item.title }}
    </div>
  </nuxt-link>
</template>
