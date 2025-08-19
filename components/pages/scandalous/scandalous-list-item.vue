<script setup lang="ts">
import type { ScandalousListItem } from '~/types'

const props = defineProps<{
  item: ScandalousListItem
}>()
</script>

<template>
  <div class="relative" @click="$router.push({ path: '/scandalous/detail', query: { id: item.id } })">
    <dx-cover class="m-0 aspect-w-11 aspect-h-4" :poster="item.thumb">
      <div class="absolute left-0 top-0 text-tiny">
        <span v-if="item.type === 2" class="dx-coin-tag">金币</span>
        <span v-if="item.type === 1" class="dx-vip-tag">VIP</span>
      </div>
      <div class="absolute right-0 top-0 size-[60px] overflow-hidden text-center text-tiny">
        <div v-if="item.is_hot" class=" bg-[#ff0000] content-tag">
          HOT
        </div>
        <div v-else-if="item.is_new" class="content-tag bg-[#efaf0f]">
          NEW
        </div>
      </div>
    </dx-cover>

    <h3 v-if="item.title" class="mb-0.5 mt-1 line-clamp-2 text-default">
      {{ item.title }}
    </h3>

    <div class="truncate text-sm text-base3">
      {{ item.author.nickname }} · {{ item.created_at }} · {{ item.category.map(_item => _item.name).join('·') }}
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.content-tag {
  width: 140%;
  transform: rotateZ(45deg) translate(8px, 60%);
}
</style>
