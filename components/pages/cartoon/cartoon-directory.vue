<script setup lang="ts">
import type { CartoonData, CartoonChapter } from '~/types'

const props = defineProps<{
  data?: CartoonData['detail']
  episodes?: CartoonChapter[]
  viewedEpisodes?: number[]
}>()

const emit = defineEmits<{
  read: [e: CartoonChapter]
}>()

const { sort, sort_directory } = inject('sort_directory', {} as any)

const route = useRoute()

function onRead(_item: CartoonChapter) {
  emit('read', _item)
}
</script>

<template>
  <div class="scroll-container !overflow-auto">
    <div class="mb-2 flex items-center justify-between px-1">
      <div class="flex items-center mt-1">
        <span class="text-xl text-white">{{ data?.finished === 0 ? '连载中' : '已完结' }}</span>
        <span class="mx-0.5 text-sm">({{ data?.update_time }})</span>
        <span class="text-sm">更新至{{ data?.series }}话</span>
      </div>
      <slot name="header" />
      <div @click="sort_directory">
        <img class="!size-[20px]" src="~/assets/image-icons/sort.png" alt="icon">
      </div>
    </div>
    <div class="grid grid-cols-1 gap-1">
      <div
        v-for="item in episodes"
        :key="item.episode"
        :class="{ 'bg-base2' : Number(route.query.sid) === item.episode }"
        class="flex items-center p-1 text-sm"
        @click="onRead(item)"
      >
        <span class="max-w-[80%] mr-auto truncate">
          {{ item.episode_title }}
        </span>
        <span v-if="item.is_free === 0" class="rounded-sm border border-solid border-base3 text-white px-1 py-[3px]">免费</span>
        <span v-if="item.is_free === 1" class="bg-primary icon-cartoon">VIP</span>
        <span v-if="item.is_free === 2 && item.view_money !== 0" class="icon-cartoon bg-[#e5b87c] text-[#911e04]">
          <span>{{ item.view_money }}金币</span>
        </span>
       
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.icon-coin {
  width: 10px;
  height: 10px;
}
.icon-cartoon {
  margin-left: 12px;
  min-width: 40px;
  text-align: center;
  border-radius: 4px;
  padding: 2px 3px;
}
</style>
