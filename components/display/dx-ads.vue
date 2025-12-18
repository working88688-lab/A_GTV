<script setup lang="ts">
import type { AdItem, BannerItem } from '@types'

const props =  withDefaults(defineProps<{
  list?: BannerItem[] | AdItem[]
  paddingX?: string,
  adKey?: string | number
  adName?: string
  adType?: string
}>(),{
  paddingX: 'px-2.2'
})

const rowOneItems = computed(() => {
  return props?.list?.length && props?.list?.length > 10 ? props.list?.slice(0, 5) : props.list
})
const rowTwoItems = computed(() => {
  return props?.list?.length && props?.list?.length > 10 ? props.list?.slice(5, props.list.length) ?? [] : []
})
</script>

<template>
  <div
    :key="props.list?.length"
    class="py-0.5"
    :class="paddingX"
    @touchstart.stop
    @touchmove.stop
    @touchend.stop
  >
    <div class="grid grid-cols-5 gap-x-1 gap-y-0.5">
      <dx-ad-link
        v-for="(item, index) in rowOneItems"
        :key="item.id" :ad-key="props.adKey" :ad-name="props.adName"
        :ad-type="props.adType" :index
        :data="item"
      >
        <slot name="item" :item="item">
          <div class="aspect-h-1 aspect-w-1 overflow-hidden rounded">
            <dx-image fit="fill" :src="item.img_url" :alt="item.title" />
          </div>
          <div class="ad-title mt-[2px] max-w-full truncate text-center text-sm text-base2">
            {{ item.title }}
          </div>
        </slot>
      </dx-ad-link>
    </div>
    <MarqueeInfinite
      v-if="rowTwoItems.length"
      :items="rowTwoItems"
      gap="0.25rem"
    >
      <template #item="{ item, index }">
        <dx-ad-link :key="item.id" :ad-key="props.adKey" :ad-name="props.adName"
                    :index="index >= 0 && index < rowTwoItems.length - 1 ? index + 5 : (index % rowTwoItems.length) + 5"
                    :ad-type="props.adType" class="ad-swipe-item" :data="item" :is-virtual="index > rowTwoItems.length - 1">
          <slot name="item" :item="item">
            <div class="aspect-h-1 aspect-w-1 overflow-hidden rounded">
              <dx-image fit="fill" :src="item.img_url" :alt="item.title" />
            </div>
            <div class="ad-title mt-[2px] max-w-full truncate text-center text-sm text-base2">
              {{ item.title }}
            </div>
          </slot>
        </dx-ad-link>
      </template>
    </MarqueeInfinite>
  </div>
</template>

<style lang="postcss" scoped>
.ad-swipe-item {
  width: 61px;
  height: 61px;
}
:deep(.report-click-item) {
  width: 61px;
}
</style>
