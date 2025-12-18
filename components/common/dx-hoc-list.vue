<script setup lang="ts">
import type { ListProps } from 'vant'
import type { ApiLike, FetchListOption } from '~/types'

import { isEqual } from 'lodash-es'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(
  defineProps<{
    api: ApiLike | string
    params?: Record<string, any>
    routeQueries?: string[]
    showEmpty?: boolean
    showEnd?: boolean
    refresh?: boolean
    pullup?: boolean
    classNames?: string
    immediate?: boolean
    ready?: boolean
    loadingWhenRefresh?: boolean
    fields?: string
    filter?: (keyword: any) => boolean
    listProps?: Partial<ListProps> & { disabledRefresh?: boolean, isEnd?: boolean }
    success?: (...args: any[]) => void
    useWatch?: boolean
    fetchOptions?: FetchListOption
    onTrack?: (data: any) => void
  }>(),
  {
    params: undefined,
    showEmpty: true,
    showEnd: true,
    refresh: true,
    loadingWhenRefresh: true,
    pullup: true,
    routeQueries: undefined,
    classNames: undefined,
    immediate: true,
    ready: true,
    useWatch: true,
    fields: 'list',
    filter: undefined,
    fetchOptions: () => ({})
  },
)

defineSlots<{
  item: (props: { item: any, index: number, items: any[], page: { page?: number } }) => any
  header: (data: any) => any
  nav: (data: any) => any
  list: (props: { items: any[] }) => any
}>()

const scrollRef = ref()

const init_data = ref()

const {
  listData,
  loading,
  execute,
  refresh: _refresh,
  isEnd,
  result,
  page,
  effect,
  refreshing,
} = useFetchList<any>({
  api: props.api,
  fields: props.fields,
  params: props.params,
  routeQueries: props.routeQueries,
  immediate: props.immediate && props.ready,
  usePageSize: false,
  loadingWhenRefresh: props.loadingWhenRefresh,
  success() {
    if (!init_data.value) {
      const { list, ...rest } = result.value.data
      init_data.value = {
        ...rest,
      }
    }
    if (props.onTrack) {
      props.onTrack({
        count: listData.value.length
      })
    }
    props.success?.(result.value)

    if (import.meta.dev) {
      init_data.value.run_light = '开发环境模拟跑马灯，打包后自动删除'
    }
  },
  before_refresh() {
    scrollRef.value?.scrollTo(0)
  },
  ...props.fetchOptions,
})

const render_list = computed(() => {
  return props.filter ? listData.value.filter(item => props?.filter?.(item)) : listData.value
})

const is_empty = computed(() => {
  return render_list.value.length === 0
})

function fetch_data() {
  return execute(props.params)
}

async function refresh_data(_params = {}) {
  effect.value = true
  return _refresh({
    ...props.params,
    ..._params,
  }).finally(() => {
    effect.value = false
  })
}

// 排序
function sort(compare: (a: any, b: any) => number) {
  listData.value.sort(compare)

  listData.value = [...listData.value]
}

function maybe_reactive(val: MaybeRefOrGetter): boolean {
  return isReactive(val) || isRef(val)
}

if (props.useWatch) {
  if (props.params && maybe_reactive(props.params)) {
    watch(props.params, refresh_data)
  }
  else {
    watch(
      () => props.params,
      (val: any, nVal: any) => {
        if (!isEqual(val, nVal)) {
          refresh_data()
        }
      },
    )
  }
}

defineExpose({
  refresh_data,
  sort,
})
</script>

<template>
  <dx-list
    ref="scrollRef"
    v-model:loading="loading"
    v-model:refreshing="refreshing"
    :pullup="props.pullup ? fetch_data : undefined"
    :pull-down-refresh="props.refresh ? refresh_data : undefined"
    :is-end="showEnd && isEnd"
    :is-empty="showEmpty && is_empty"
    v-bind="listProps"
  >
    <dx-spin v-if="effect && !refreshing" />
    <slot key="nav" name="nav" :data="init_data" />
    <div v-bind="$attrs">
      <slot key="header" name="header" :data="init_data" />
      <slot
        v-for="(item, index) in render_list"
        name="item"
        :items="render_list"
        :index="index"
        :item="item"
        :page
      />

      <slot name="list" :items="render_list" />
    </div>
  </dx-list>
</template>
