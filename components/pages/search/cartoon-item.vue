<script setup lang="ts">
import type { BaseCard } from '~/types'

const props = withDefaults(
  defineProps<{
    item?: BaseCard
    page?: string
    replace?: boolean
    titleOneLine?: boolean
  }>(),
  {
    item: undefined,
    page: 'cartoon/detail',
    replace: false,
    titleOneLine: true
  },
)

const __ = useNuxtApp()

function nav() {
  if (props.replace) {
    __.$Replace(`/${props.page}?id=${props.item?.id}&title=${props.item?.title}`)
  }
  else {
    __.$NavigateTo(`/${props.page}?id=${props.item?.id}&title=${props.item?.title}`)
  }
}
</script>

<template>
  <div class="graphic-information-common" @click="nav">
    <dx-cover class="aspect-h-4 aspect-w-3" :poster="props.item?.thumb">
      <div class="absolute right-[4px] top-[4px] text-tiny">
<!--        <span v-if="item.is_free === 2" class="dx-coin-tag">金币</span>-->
<!--        <span v-if="item.is_free === 1" class="dx-vip-tag">VIP</span>-->
        <dx-pay-type
          v-if="item.is_free === 1 || item.is_free === 2 && item?.view_money"
          :coins="item?.view_money"
        />
      </div>
      <div class="absolute left-0 right-0 bottom-0 h-[30px] linear-bg">
        <div v-if="item?.views_count_str" class="absolute left-[4px] bottom-[4px] text-tiny flex items-center">
          <img class="size-[16px] block" src="~/assets/images/resource/tab/ic-eyes.png" alt="浏览量">
          <div>{{ item?.views_count_str }}</div>
        </div>
      </div>
    </dx-cover>

    <div class="text-white text-base mt-0.5" :class="[titleOneLine ? 'truncate' : 'line-clamp-2']">
      {{ props.item?.title }}
    </div>
    <div v-if="item.finished_str" class="text-base mt-0.5" :class="[titleOneLine ? 'truncate' : 'line-clamp-2', item?.finished === 1 ? 'text-base3': 'text-myellow']">
        {{`${item.finished_str}·共${item.tip1}` }}
    </div>
  </div>
</template>
