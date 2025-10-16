<script setup lang="ts">
const props = defineProps<{
  items?: any[]
}>()

const router = useRouter()

const ICONS = {
  1: {
    name: '热门榜',
    tap: () => {
      router.push('home/rankings?type=gv')
    },
  },
  2: {
    name: '直播',
    tap: () => {
      router.push('/live/home')
    },
  },
  3: {
    name: 'AI',
    tap: () => {
      router.push('/ai/home')
    },
  },
  4: {
    name: '资源',
    tap: () => {
      router.push('/post?type=1')
    },
  },
  5: {
    name: '热门分类',
    tap: () => {
      router.push('/home/type')
    },
  },
} as any

function handlePage(type: number) {
  const item = ICONS[type]
  if (item) {
    item.tap()
  }
}
</script>

<template>
  <div class="flex justify-around gap-3">
    <template v-for="item in items" :key="item.type">
      <div
        class="relative pb-0.5 icon-item"
        @click.stop="handlePage(item.type)"
      >
        <div class="size-5 mx-auto">
          <dx-image :src="item.icon" />
        </div>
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
