<script setup lang="ts">
import type { ApiLike, RecommendItem, TabItem, VideoItem } from '~/types'

const props = defineProps<{
  item: TabItem
  active?: boolean
  type?: string
}>()

const cacheData = ref<any>({})
const __ = useNuxtApp()
const restData = ref()

function getCurrentTabData(url: string) {
  return __.$Api.createApi({ url, method: 'post' })
}
function getRandomSubset(arr: VideoItem[], count: number) {
  const result = []
  const max = arr.length
  while (result.length < count) {
    const randomIndex = Math.floor(Math.random() * max)
    const randomElement = arr.slice(randomIndex, randomIndex + 1)[0]
    result.push(randomElement)
  }

  return result
}
const { listData, execute, loading, refresh, result, isEmpty, isEnd } = useFetchList<RecommendItem>({
  api: getCurrentTabData(props.item.api) as unknown as ApiLike,
  params: {
    ...(props.item?.params ?? {}),
  },
  success() {
    if (!restData.value) {
      const { list, ...rest } = result.value.data
      restData.value = {
        ...rest,
      }
    }
  },
  immediate: true,
})
const list_more = __.$Api.createApi({
  url: 'api/element/list_more',
})
async function onReplacemore(_data: RecommendItem) {
  const id = _data.id

  if (!cacheData.value[id]) {
    cacheData.value[id] = {
      loading: true,
    }
    try {
      const res = await list_more({
        id,
        sort: 'new',
        page: 1,
        size: 100,
      }) as any
      cacheData.value[id].values = [...res.data.list]
    }
    catch (error) {
      console.log('error: ', error)
    }
    finally {
      cacheData.value[id].loading = false
    }
  }
  else {
    cacheData.value[id].loading = true
  }
  listData.value = listData.value.map((item) => {
    return item.id === id
      ? {
          ...item,
          values: getRandomSubset(cacheData.value[id].values, 6),
        }
      : item
  })

  cacheData.value[id].loading = false
}
</script>

<template>
  <div class="container">
    <dx-list
      v-model:loading="loading"
      :pullup="execute"
      :is-end="isEnd"
      :is-empty="isEmpty"
      :is-ready="!loading"
      :pull-down-refresh="refresh"
    >
      <dx-ads v-if="restData?.banner?.length" class="mx-1" :list="restData?.banner" />
      <div
        v-for="(_item, index) in listData"
        :key="index"
        class="mt-1.5"
      >
        <div class="px-1 mb-1.5 ">
          <span class="text-xl font-semibold">{{ _item.title }}</span>
          <span class="text-sm text-base3">{{ _item.sub_title }}</span>
        </div>
        <template v-if="_item.type !== 3 && _item.type !== 5">
          <div class="dx-grid-2">
            <recommend-item
              v-for="(subItem, _index) in _item.values"
              :key="subItem.id + index + _index"
              :item="subItem"
            />
          </div>
        </template>
        <template v-if="_item.type === 3">
          <recommend-item
            v-for="(subItem) in _item.values.slice(0, 1)"
            :key="subItem.id"
            class="px-1 mb-1.5"
            :type="1"
            :item="subItem"
          />

          <div class="dx-grid-2">
            <recommend-item
              v-for="(subItem) in _item.values.slice(1, 5)"
              :key="subItem.id "
              :item="subItem"
            />
          </div>
        </template>
        <template v-if="_item.type === 5">
          <div class="dx-grid-2">
            <recommend-item
              v-for="(subItem) in _item.values.slice(0, 6)"
              :key="subItem.id"
              :item="subItem"
            />
          </div>
        </template>

        <div class="dx-grid-2 my-1.5">
          <dx-button
            class="bottom_btn"
            loading-text="更换中"
            :loading="cacheData[_item.id]?.loading"
            type="default"
            block
            @click="onReplacemore(_item)"
          >
            换一换
          </dx-button>
          <dx-button block :to="`/tag?_type=theme&id=${_item.id}&title=${_item.title}`" class="bottom_btn">
            更多
          </dx-button>
        </div>
      </div>
    </dx-list>
  </div>
</template>

<style lang="postcss" scoped>

</style>
