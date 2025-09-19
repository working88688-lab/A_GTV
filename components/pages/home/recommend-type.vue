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
  1: {
    icon: itemIcon1,
    name: '热门榜',
    tap: () => {
      router.push('home/rankings?type=gv')
    },
  },
  2: {
    icon: itemIcon2,
    name: '直播',
    tap: () => {
      router.push('/live/home')
    },
  },
  3: {
    icon: itemIcon3,
    name: 'AI',
    tap: () => {
      router.push('/ai/home')
    },
  },
  4: {
    icon: itemIcon4,
    name: '资源',
    tap: () => {
      router.push('/user/fan-rank')
    },
  },
  5: {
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
    <template v-for="item in items" :key="item.type">
      <div
        v-if="ICONS[item.type]"
        class="relative pb-0.5 icon-item"
        @click.stop="ICONS[item.type].tap"
      >
        <img class="size-5 mx-auto" :src="ICONS[item.type].icon">
        <div class="text-sm text-center text-[#c8c9cd]">
          {{ item.title }}
        </div>
      </div>
    </template>
  </div>
</template>

<style lang="postcss" scoped>
.icon-item {
  flex: 1;
}
</style>
