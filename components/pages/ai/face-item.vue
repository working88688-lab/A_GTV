<script setup lang="ts">
import type { Ai } from '~/types'

const props = defineProps<{
  item: Ai
}>()

const router = useRouter()
const dynamicStore = useDynamicStore()

function to() {
  dynamicStore.update_cache(CACHE_KEY.AI_FACE, props.item)
  const title = `模板-${props.item.title}`
  router.push(`/ai/replace-face?id=${props.item.id}&title=${title}`)
}
</script>

<template>
  <div @click="to">
    <dx-cover class="h-[220px] aspect-w-4" :poster="item.thumb">
      <dx-pay-type :coins="item.coins" class="absolute right-0 top-0 text-tiny" />
    </dx-cover>
    <div class="text-base13 truncate">
      {{ item.title }}
    </div>
  </div>
</template>

<style scoped>
.truncate {
  margin: 8px 0 11px;
}
</style>
