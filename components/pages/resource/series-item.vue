<script setup lang="ts">
const props = defineProps<{
  poster: string
  title: string
  follow: number
  workNum?: number
  type: any
  api: string
}>()

const __ = useNuxtApp()
</script>

<template>
  <dx-link class="flex items-center">
    <div class="w-[120px]">
      <dx-cover class="aspect-h-9 aspect-w-16" :poster="poster" />
    </div>
    <div class="ml-2">
      <div>{{ title }}</div>
      <div class="text-sm text-base3">
        {{ $Utils.formatNumber(follow) }}关注
      </div>
      <div class="text-sm text-base3">
        {{ $Utils.formatNumber(workNum || 0) }}作品
      </div>
    </div>
    <dx-btn-like
      :id="$attrs.id"
      class="ml-auto"
      :use-toast="false"
      align="row"
      :like="$attrs.is_follow === 1"
      :api="props.api"
      :params="{ id: $attrs.id }"
      :cache="{ type }"
    >
      <template #icon="{ isLike }">
        <dx-button
          :color="isLike ? 'var(--dx-gray-color)' : undefined"
          class="!w-[60px]"
          :round="false"
          size="mini"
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
