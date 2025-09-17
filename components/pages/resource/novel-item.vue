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
  <dx-link :to="`/novel/detail?id=${item.id}&title=${item.name}`">
    <template v-if="props.type === 'card'">
      <dx-cover class="aspect-h-4 aspect-w-3" :poster="item.thumbnail">
        <span v-if="showViewCount" class="dx-cover-bottom-left">{{ $Utils.formatNumber(item.view_count) }}观看</span>
        <div class="absolute right-[4px] top-[4px] text-tiny">
          <dx-pay-type
            v-if="item.type === 1 || item.type === 2 && item?.coins"
            :coins="item?.coins"
          />
        </div>
      </dx-cover>
      <div class="mt-0.5 truncate text-base13">
        {{ item.name }}
      </div>
      <div class="text-sm text-base11">
        {{ item.is_end ? '完结' : '连载中' }}
      </div>
    </template>
    <template v-else>
      <div class="flex items-end">
        <div class="w-[90px] max-w-full flex-shrink-0">
          <dx-cover class="aspect-h-4 aspect-w-3" :poster="item.thumbnail">
            <div class="absolute right-[4px] top-[4px] text-tiny">
              <dx-pay-type
                v-if="item.type === 1 || item.type === 2 && item?.coins"
                :coins="item?.coins"
              />
            </div>
          </dx-cover>
        </div>
        <div class="ml-1 flex-1 overflow-hidden">
          <div class="mb-0.5 truncate text-default text-base13">
            {{ item.name }}
          </div>
          <div class="line-clamp-3 min-h-[54px] text-sm text-base3">
            {{ item.description }}
          </div>
          <div class="mt-1 flex items-center text-sm text-base3">
            <span v-if="showViewCount" class="mr-auto">{{ $Utils.formatNumber(item.view_count) }}观看</span>
            <span>
              <template v-if="item.is_end">完结</template>
              <template v-else>连载中/最新{{ item.chapter_count }}章</template>
            </span>
          </div>
        </div>
      </div>
    </template>
  </dx-link>
</template>
