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
      <div class="absolute left-0 text-sm text-white right-0 flex linear-bg bottom-0 px-1 py-0.5">
        <div v-if="item.coins !== 0" class="flex items-center">
          <img class="size-2 mr-0.5" src="~/assets/images/coin.png">
          {{ item.coins }}
        </div>
        <span class="ml-auto">{{ item.duration_str }}</span>
      </div>
      <dx-pay-type
        :coins="item.coins"
        class="absolute left-0.5 top-0.5"
      />
    </dx-cover>
    <div class="line-clamp-2 my-0.5">
      {{ item.title }}
    </div>
    <div class="text-base3 flex text-sm">
      <div class="flex items-center">
        <img class="size-[18px] mr-0.5" src="~/assets/images/eye-open.png">
        {{ $Utils.formatNumber(item.count_play) }}
      </div>
      <div class="ml-auto flex items-center">
        <img class="size-[18px] mr-0.5" src="~/assets/images/zan.png">
        {{ $Utils.formatNumber(item.count_like) }}
      </div>
    </div>
  </dx-stack-link>
</template>

<style lang="postcss" scoped>

</style>
