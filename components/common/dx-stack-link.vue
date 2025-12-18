<script setup lang="ts">
import type { VideoItem } from '~/types'
import type { LiveItem } from '~/types/live-type';

const props = withDefaults(
  defineProps<{
    id: number
    replace?: boolean
    item?: VideoItem | LiveItem
    list?: VideoItem[]
    api?: string
    isLink?: boolean
    mvType?: 1 | 2 | 3 | 4 // 普通视频，片库，动漫, 短视频
    index?: number
    params?: any
    fieldPath?: string
  }>(),
  {
    id: 0,
    replace: false,
    item: () => ({}) as unknown as VideoItem,
    list: undefined,
    api: undefined,
    isLink: true,
    mvType: 1,
  },
)
const emit = defineEmits<{
  click: [e: VideoItem | LiveItem]
}>()

const stackStore = useStackStore()
const router = useRouter()
const NAVIGATES = {
  1: '/player',
  2: '/original-player',
  3: '/original-player',
  4: '/short-player',
}
function navigateToVideo() {
  if (props.mvType === 4 && props.list) {
    stackStore.updateStacks(props.list)
    stackStore.update_api(props.api ?? '')
    stackStore.updateIndex(props.index ?? 0)
    stackStore.update_params(props.params || {})
    stackStore.updateFieldPath(props.fieldPath || 'data')
  }

  if (props.isLink) {
    const id = props.id || props.item.id
    const action = props.replace ? router.replace : router.push
    action(`${NAVIGATES[props.mvType]}?id=${id}&type=${props.mvType}`)
  }
  else {
    emit('click', props.item)
  }
}
</script>

<template>
<!-- .stop 冒泡触发埋点，去除 -->
  <div class="stack-link" @click="navigateToVideo">
    <slot />
  </div>
</template>
