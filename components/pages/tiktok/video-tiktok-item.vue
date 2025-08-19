<script setup lang="ts">
import type { VideoItem } from '@types'

const props = withDefaults(
  defineProps<{
    item: VideoItem
    showTitle?: boolean
    api?: string
    list?: VideoItem[]
    index?: number
    params?: any
    fieldPath?: string
  }>(),
  {

  },
)
</script>

<template>
  <dx-stack-link
    :id="props.item.id"
    :field-path="props.fieldPath"
    :api="props.api"
    :params="props.params"
    :item="props.item"
    :list="props.list"
    :index="props.index"
    :mv-type="4"
  >
    <dx-cover
      class="aspect-w-4 aspect-h-5"
      :poster="props.item.thumb_cover"
    >
      <div class="absolute linear-bg p-0.5 flex text-white items-center left-0 right-0 bottom-0">
        <img
          class="size-2 mr-0.5"
          src="~/assets/image-icons/play.png"
          alt="icon"
        >
        {{ $Utils.formatNumber(item?.count_play) }}次播放
      </div>
      <dx-pay-type
        :coins="item.coins"
        class="absolute left-0.5 top-0.5"
      />
    </dx-cover>
    <h3
      v-if="showTitle"
      class="truncate text-default  mt-0.5"
    >
      {{ item.title }}
    </h3>
  </dx-stack-link>
</template>

<style scoped>

</style>
