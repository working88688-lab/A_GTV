<script setup lang="tsx">
import { useThrottleFn } from '@vueuse/core'

interface TabField {
  field: string
  conf: Array<{
    id: number
    name: string
  }>
  active: any
}
const props = defineProps<{
  api: any
  tabs?: TabField[]
}>()

const emit = defineEmits<{
  change: [e: any]
}>()
const __ = useNuxtApp()
const render_tabs = ref<TabField[]>([])
if (props.api) {
  const { data } = useMyFetch<TabField[]>({
    api: props.api,
    immediate: true,
    success() {
      data.value.forEach((item) => {
        render_tabs.value.push({
          ...item,
          conf: [...(item?.conf ?? [])],
          active: item.conf?.[0]?.id,
        })
      })
    },
  })
}
else if (props.tabs) {
  props.tabs.forEach((item) => {
    render_tabs.value.push({
      ...item,
      conf: [...(item?.conf ?? [])],
      active: item.conf?.[0]?.id,
    })
  })
}

const active_tabs = computed(() => {
  return render_tabs.value?.reduce(
    (acc: Record<string, any>, cur: any) => {
      return {
        ...acc,
        [`${cur.field}`]: cur.active,
      }
    },
    {} as Record<string, any>,
  )
})

const throttledFn = useThrottleFn(() => {
  emit('change', active_tabs.value)
}, 100)

function on_tab_change() {
  throttledFn()
}
</script>

<template>
  <dx-tabs
    v-for="tab in render_tabs"
    v-model:active="tab.active"
    class="text-medium"
    title-inactive-color="var(--dx-base13-color)"
    v-bind="$attrs"
    static
    shrink
    @change="on_tab_change"
  >
    <van-tab v-for="item in tab.conf" :title="item.name" :name="item.id" />
  </dx-tabs>
</template>

<style lang="postcss" scoped>
.text-medium > :deep(.van-tabs__wrap) {
  --van-tabs-line-height: 40px;
}
</style>
