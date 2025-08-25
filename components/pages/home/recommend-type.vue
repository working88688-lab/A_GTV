<script setup lang="ts">

import itemIcon1 from '~/assets/images/home/recommend/icon1.png'
import itemIcon2 from '~/assets/images/home/recommend/icon2.png'
import itemIcon3 from '~/assets/images/home/recommend/icon3.png'
import itemIcon4 from '~/assets/images/home/recommend/icon4.png'
import itemIcon5 from '~/assets/images/home/recommend/icon5.png'

const props = defineProps<{
  items?: any[]
}>()

const router = useRouter()

const ICONS = {
  day: {
    icon: itemIcon1,
    tap: () => {
      router.push('/discovery/daily-pick')
    },
  },
  compilation: {
    icon: itemIcon2,
    tap: () => {
      router.push('/home/collect')
    },
  },
  girl: {
    icon: itemIcon3,
    tap: () => {
      router.push('/dating')
    },
  },
  club: {
    icon: itemIcon4,
    tap: () => {
      router.push('/user/fan-rank')
    },
  },
  hot: {
    icon: itemIcon5,
    tap: () => {
      router.push('/user/fan-rank')
    },
  },
} as any
</script>

<template>
  <div class="flex justify-around gap-3">
    <div
      v-for="(item, index) in items"
      :key="index"
      class="relative py-0.5 icon-item"
      @click.stop="ICONS[item.type].tap"
    >
      <img class="size-5 mx-auto" :src="ICONS[item.type].icon">
      <div class="text-sm text-center text-base12">
        {{ item.name }}
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.icon-item {
  flex: 1;
}
</style>
