<script setup lang="ts">
import type { Novel } from '~/types'

const props = withDefaults(
  defineProps<{
    item: Novel
    type?: 'card' | 'item' | string
    showViewCount?: boolean
  }>(),
  {
    type: 'item',
    showViewCount: true,
  },
)
</script>

<template>
  <dx-link :to="`/novel/detail?id=${item.id}`">
    <template v-if="props.type === 'card'">
      <dx-cover class="aspect-h-4 aspect-w-3" :poster="item.thumb_full">
        <div v-if="showViewCount" class="absolute bottom-[6px] left-[5px] right-[6px] flex items-center justify-between">
          <div class="flex-center">
            <img class="size-[20px] mr-[2px]" src="~/assets/images/resource/views.png">
            <span class="text-mini">{{ $Utils.formatNumber(item.rating) }}</span>
          </div>
          <div :class="`text-tiny status ${item.is_finish === 1 ? ' end' : ''}`">{{ item.is_finish === 1 ? '完结' : '连载中' }}</div>
        </div>
        <!-- <div class="absolute right-[4px] top-[4px] text-tiny">
          <dx-pay-type
            v-if="item.type === 1 || item.type === 2 && item?.coins"
            :coins="item?.coins"
          />
        </div> -->
      </dx-cover>
      <div class="mt-0.5 truncate text-base13">
        {{ item.title }}
      </div>
      <div class="text-tiny text-base3 mt-0.5 truncate">
        {{ item.desc }}
      </div>
    </template>
    <template v-else>
      <div>
        <div class="flex-shrink-0">
          <dx-cover class="aspect-h-4 aspect-w-3" :poster="item.thumb_full">
            <div v-if="showViewCount" class="absolute bottom-[6px] left-[5px] right-[6px] flex items-center justify-between">
              <div class="flex-center">
                <img class="size-[20px] mr-[2px]" src="~/assets/images/resource/views.png">
                <span class="text-mini">{{ $Utils.formatNumber(item.rating) }}</span>
              </div>
            </div>
            <!-- <div class="absolute right-[4px] top-[4px] text-tiny">
              <dx-pay-type
                v-if="item.type === 1 || item.type === 2 && item?.coins"
                :coins="item?.coins"
              />
            </div> -->
          </dx-cover>
        </div>
        <div class="flex-1 overflow-hidden">
          <div class="mb-0.5 mt-[2px] truncate text-sm text-base13">
            {{ item.title }}
          </div>
          <div class="flex items-center">
            <span v-if="item.is_finish" class="text-base3 text-tiny">
              完结 · 共{{ item.newest_series }}话
            </span>
            <span v-else class=" text-myellow text-tiny">连载中 · 更新{{ item.newest_series }}章</span>
          </div>
        </div>
      </div>
    </template>
  </dx-link>
</template>

<style lang="less" scoped>
.status {
  padding: 2px 4px;
  border-radius: 16px;
  background-color: #36f;
  line-height: 1;

  &.end {
    background-color: #e6e6e6;
    color: #333;
  }
}
</style>
