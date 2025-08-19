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
    titleOneLine: true,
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
      <div class="absolute left-0 top-0 text-tiny">
        <span v-if="item.is_free === 2" class="dx-coin-tag">金币</span>
        <span v-if="item.is_free === 1" class="dx-vip-tag">VIP</span>
      </div>
    </dx-cover>

    <div class="text-white text-base mt-0.5" :class="[titleOneLine ? 'truncate' : 'line-clamp-2']">
      {{ props.item?.title }}
    </div>
  </div>
</template>
