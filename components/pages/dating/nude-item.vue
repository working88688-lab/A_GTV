<script setup lang="ts">
import type { NudeItem } from '@types'

const { item } = defineProps<{
  item: NudeItem
}>()

const __ = useNuxtApp()
</script>

<template>
  <dx-link :to="`/dating/nude?id=${item.id}`">
    <dx-cover class="aspect-h-6 aspect-w-5" :poster="item.thumb_url">
      <div class="nude-tag absolute left-0 top-0 px-0.5 text-tiny py-[1px] bg-primary rounded-tl-sm rounded-br">
        {{ item.buy_num }}人约过
      </div>
    </dx-cover>
    <h3 class="text-normal font-medium my-0.5">
      {{ item.title }}
    </h3>
    <div class="flex text-sm text-base3">
      {{ item.girl_age }}岁/{{ item.girl_height }}cm/{{ item.girl_weight }}kg/{{ item.girl_cup }}罩杯

      <!-- <span class="ml-auto">#{{ item.type_str }}</span> -->
    </div>
  </dx-link>
</template>

<style lang="postcss" scoped>

</style>
