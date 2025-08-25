<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    item?: any
    type?: number
  }>(),
  {
    data: () => ({}),
    type: 0,
  },
)
</script>

<template>
  <dx-stack-link
    :id="item.id"
    class="featured-avItem TwoColumnsVideo Concentration"
    :item="item"
    :class="[`type_${type}`]"
  >
    <dx-cover class="aspect-w-9 aspect-h-5" :poster="item.thumb_cover">
      <dx-pay-type
        :coins="item.coins"
        class="absolute"
      />
    </dx-cover>
    <div class="line-clamp-2 title">
      {{ item.title }}
    </div>
    <div class="text-base3 flex text-sm">
      <div class="flex items-center">
        <img class="size-[18px] mr-0.5" src="~/assets/images/home/video-views.png">
        {{ $Utils.formatNumber(item.count_play) }}
      </div>
      <div class="ml-auto flex items-center">
        {{ item.duration_str }}
      </div>
    </div>
  </dx-stack-link>
</template>

<style lang="postcss" scoped>
.title {
  margin: 4px 0 7.5px;
  line-height: 1.5;
  color: #eee;
}
</style>
