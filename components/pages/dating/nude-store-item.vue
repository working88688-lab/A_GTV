<script setup lang="ts">
import type { NudeItem } from '@types'

const { item, showStatus } = defineProps<{
  item: NudeItem
  showStatus?: boolean
}>()

const __ = useNuxtApp()

const store_girl_set = __.$Api.createApi({
  url: 'api/chat/store_girl_set',
  axiosConfig: {
    showSuccess: true,
  },
})

function update() {
  store_girl_set({
    id: `${item.id}`,
    action: item.status === 1 ? 'down' : 'up',
  })
}

const router = useRouter()
const dynamicStore = useDynamicStore()

function navigate() {
  dynamicStore.update_cache(CACHE_KEY.CHAT_EDIT_ITEM, item)
  router.push(`/dating/nude-edit?id=${item.id}`)
}
</script>

<template>
  <div @click="navigate">
    <dx-cover class="aspect-h-6 aspect-w-5" :poster="item.thumb_url">
      <div class="nude-tag is-creator absolute left-0 top-0 px-0.5 text-tiny py-[1px] bg-primary rounded-tl-sm rounded-br">
        {{ item.buy_num }}人约过
      </div>

      <div v-if="showStatus" class="absolute right-1 px-1 rounded-br-sm rounded-bl-sm py-0.5 top-0 text-tiny bg-[#eb445a]" @click.stop.prevent="update">
        {{ item.status === 1 ? '上架' : '下架' }}
      </div>
    </dx-cover>
    <h3 class="text-normal font-medium my-0.5">
      {{ item.title }}
    </h3>
    <div class="flex text-sm text-base3">
      {{ item.girl_age }}岁/{{ item.girl_height }}cm/{{ item.girl_weight }}kg/{{ item.girl_cup }}罩杯

      <!-- <span class="ml-auto">#{{ item.type_str }}</span> -->
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.nude-tag {
  &.is-creator {
    background: linear-gradient(to right, #047de0, #a92fe2);
  }
}
</style>
