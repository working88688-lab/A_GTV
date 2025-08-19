<script setup lang="ts">
import type { TopicItem } from '~/types'

const props = withDefaults(defineProps<{
  item: TopicItem
  followApi?: string
  idKey?: string
  to?: string
}>(), {
  followApi: 'api/community/follow_topic',
  idKey: 'topic_id',
  to: 'post/topic',
})

const __ = useNuxtApp()
</script>

<template>
  <dx-link class="flex items-center" :to="`/${props.to}?id=${item.id}&title=${item.name}`">
    <div class="w-[150px] flex-shrink-0">
      <dx-cover class="aspect-h-9 aspect-w-16" :poster="item.thumb" />
    </div>
    <div class="mx-1 flex-1 overflow-hidden text-base3">
      <div class="line-clamp-2 text-white text-xl">
        {{ item.name }}
      </div>
      <div class="my-0.5 text-base">
        <slot name="follow">
          关注{{ $Utils.formatNumber(item.follow_num) }}
        </slot>
      </div>
      <div class="text-base">
        <slot name="view">
          浏览{{ $Utils.formatNumber(item.view_num) }}
        </slot>
      </div>
    </div>
    <dx-btn-like :id="item.id" :use-toast="false" :like="item.is_follow === 1" :api="props.followApi" align="row" :id-key="props.idKey">
      <template #icon="{ isLike }">
        <dx-button
          :color="isLike ? 'var(--dx-gray-color)' : undefined"
          class="!h-[30px] !w-[60px] whitespace-nowrap !text-sm"
          round
        >
          {{ isLike ? '已关注' : '+ 关注' }}
        </dx-button>
      </template>
      <template #default>
        {{ '\u200B' }}
      </template>
    </dx-btn-like>
  </dx-link>
</template>

<style scoped></style>
