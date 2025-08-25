<script setup lang="ts">

import itemIcon1 from '~/assets/images/home/shota/icon1.png'
import itemIcon2 from '~/assets/images/home/shota/icon2.png'
import itemIcon3 from '~/assets/images/home/shota/icon3.png'
import itemIcon4 from '~/assets/images/home/shota/icon4.png'

const props = defineProps<{
  items?: any[]
}>()

const router = useRouter()

const ICONS = {
  yy: {
    icon: itemIcon1,
    title: '呦呦',
    tap: () => {
      router.push('/shota-detail?type=0')
    },
  },
  primary: {
    icon: itemIcon2,
    title: '小学',
    tap: () => {
      router.push('/shota-detail?type=1')
    },
  },
  juniorHigh : {
    icon: itemIcon3,
    title: '初中',
    tap: () => {
      router.push('/shota-detail?type=2')
    },
  },
  high: {
    icon: itemIcon4,
    title: '高中',
    tap: () => {
      router.push('/shota-detail?type=3')
    },
  }
} as any
</script>

<template>
  <div class="flex justify-around gap-3">
    <div
      v-for="(item, index) in Object.keys(ICONS)"
      :key="index"
      class="relative py-0.5 icon-item"
      @click.stop="ICONS[item].tap"
    >
      <img class="w-[47] h-[59px] mx-auto" :src="ICONS[item].icon">
      <div class="text-sm text-center text-base12">
        {{ ICONS[item].title }}
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.icon-item {
  flex: 1;
}
</style>
