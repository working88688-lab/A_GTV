<script setup lang="ts">
import bg1 from '~/assets/images/home/recommend/bg1.png'
import bg2 from '~/assets/images/home/recommend/bg2.png'
import bg3 from '~/assets/images/home/recommend/bg3.png'
import bg4 from '~/assets/images/home/recommend/bg4.png'

import itemIcon1 from '~/assets/images/home/recommend/icon1.png'
import itemIcon2 from '~/assets/images/home/recommend/icon2.png'
import itemIcon3 from '~/assets/images/home/recommend/icon3.png'
import itemIcon4 from '~/assets/images/home/recommend/icon4.png'

const props = defineProps<{
  items?: any[]
}>()

const router = useRouter()

const ICONS = {
  day: {
    icon: itemIcon1,
    bg: bg1,
    tap: () => {
      router.push('/discovery/daily-pick')
    },
  },
  compilation: {
    icon: itemIcon2,
    bg: bg2,
    tap: () => {
      router.push('/home/collect')
    },
  },
  girl: {
    icon: itemIcon3,
    bg: bg3,
    tap: () => {
      router.push('/dating')
    },
  },
  club: {
    icon: itemIcon4,
    bg: bg4,
    tap: () => {
      router.push('/user/fan-rank')
    },
  },
} as any
</script>

<template>
  <div class="flex justify-around gap-1 px-1">
    <div
      v-for="(item, index) in items"
      :key="index"
      class="relative py-0.5 icon-item"
      @click.stop="ICONS[item.type].tap"
    >
      <div class="absolute left-0 bottom-0">
        <img :src="ICONS[item.type].bg" alt="">
      </div>
      <div>
        <img class="size-4 mx-auto" :src="ICONS[item.type].icon">
        <div class="text-sm text-center text-white">
          {{ item.name }}
        </div>
        <div class="text-tiny text-center text-base3">
          {{ item.tip }}
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.icon-item {
  width: 82px;
}
</style>
