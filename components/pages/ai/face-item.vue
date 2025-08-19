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
    <dx-cover class="aspect-h-5 aspect-w-4" :poster="item.thumb">
      <dx-pay-type :coins="true" class="absolute left-0 top-0 text-tiny">
        {{ item.coins }}
      </dx-pay-type>
    </dx-cover>
    <div class="text-base13 my-0.5 truncate">
      {{ item.title }}
    </div>
  </div>
</template>

<style scoped></style>
