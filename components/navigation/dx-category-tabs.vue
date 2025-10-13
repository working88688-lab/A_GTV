<script setup lang="tsx">
import { useThrottleFn } from '@vueuse/core'
import { useGtvFetch } from '~/composables/use-fetch'

interface TabField {
  name: string
  items: Array<{
    value: string | number
    label: string
  }>
  active: any
}
const props = defineProps<{
  api: any
  tabs?: TabField[]
  activeTab?: any
  type?: any
}>()

const emit = defineEmits<{
  change: [e: any]
}>()
const __ = useNuxtApp()
const render_tabs = ref<TabField[]>([])
const priority: Record<string, number> = {
  cate: 0,
  sort: 1,
}

if (props.api) {
  const { data } = useGtvFetch<any>({
    api: props.api,
    immediate: true,
    success() {
      if (props.type === 'anime') {
        Object.keys(data.value.search).sort((a, b) => priority[a] - priority[b]).forEach((key: any) => {
          const items = data.value.search[key].map((sub: any) => ({ label: sub.name, value: sub.key }))
          const active = key === props.activeTab?.value ? props.activeTab.key : items[0]?.value
          render_tabs.value.push({
            name: key,
            items,
            active,
          })
        })
      }
      else {
        data.value?.category?.forEach((item: any) => {
          const active = item.name === props.activeTab?.key ? props.activeTab.value : item.items?.[0]?.value
          render_tabs.value.push({
            ...item,
            active,
          })
        })
      }
    },
  })
}
else if (props.tabs) {
  props.tabs.forEach((item) => {
    const active = item.name === props.activeTab?.key ? props.activeTab.value : item.items?.[0]?.value
    render_tabs.value.push({
      ...item,
      active,
    })
  })
}

const active_tabs = computed(() => {
  return render_tabs.value?.reduce(
    (acc: Record<string, any>, cur: any) => {
      return {
        ...acc,
        [`${cur.name}`]: cur.active,
      }
    },
    {} as Record<string, any>,
  )
})

const tabLine = computed(() => {
  return props.type === 'images'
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
    class="text-medium category-tab"
    title-inactive-color="var(--dx-base13-color)"
    v-bind="$attrs"
    static
    shrink
    @change="on_tab_change"
  >
    <van-tab v-for="item in tab.items" :title="item.label" :name="item.value" />
  </dx-tabs>
</template>

<style lang="postcss" scoped>
.text-medium > :deep(.van-tabs__wrap) {
  --van-tabs-line-height: 40px;
}

.category-tab {
  :deep(.van-tab--active) {
    transform: scale(1);

    .van-tab__text {
      padding: 3.5px 13.3px;
      border-radius: 32px;
      background-image: linear-gradient(to bottom, #36f 0%, #4e3af9);
      color: #fff;
      font-size: 14px !important;
      line-height: 1.14;
      letter-spacing: 0.42px;
      font-weight: normal;
    }
  }
}
</style>
