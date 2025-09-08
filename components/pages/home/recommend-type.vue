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
    name: '热门榜',
    tap: () => {
      router.push('/discovery/daily-pick')
    },
  },
  compilation: {
    icon: itemIcon2,
    name: '直播',
    tap: () => {
      router.push('/home/collect')
    },
  },
  girl: {
    icon: itemIcon3,
    name: 'AI',
    tap: () => {
      router.push('/ai/home')
    },
  },
  club: {
    icon: itemIcon4,
    name: '资源',
    tap: () => {
      router.push('/user/fan-rank')
    },
  },
  hot: {
    icon: itemIcon5,
    name: '热门分类',
    tap: () => {
      router.push('/user/fan-rank')
    },
  },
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
      <img class="size-5 mx-auto" :src="ICONS[item].icon">
      <div class="text-sm text-center text-[#c8c9cd]">
        {{ ICONS[item].name }}
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.icon-item {
  flex: 1;
}
</style>
