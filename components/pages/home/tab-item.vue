<script setup lang="ts">
import type { ApiLike, TabItem } from '~/types'

const props = defineProps<{
  item: TabItem
  active?: boolean
  type?: string
}>()

const __ = useNuxtApp()
const shareData = ref()
const shareDialogVisiable = ref(false)
const restData = ref()

function getCurrentTabData(url: string) {
  return __.$Api.createApi({ url, method: 'post' })
}

useEmitterListener('cache', async (cacheData) => {
  if (restData.value.idol) {
    const { data: _data } = cacheData

    restData.value.idol = restData.value.idol.filter((item) => {
      return item.uuid !== _data.uuid
    })
  }
})

const { listData, execute, loading, refresh, result, isEnd, isEmpty } = useFetchList<any>({
  api: getCurrentTabData(props.item.api) as unknown as ApiLike,
  params: {
    ...(props.item?.params ?? {}),
  },
  success() {
    const { tags_list, ...rest } = result.value.data
    restData.value = {
      ...rest,
    }
    console.log(result.value);
    
  },
})
function openShareDialog(_data: any) {
  shareDialogVisiable.value = true
  shareData.value = _data
}

function _refresh() {
  return refresh()
}
function fetchData() {
  return execute({
    ...(props.item?.params ?? {}),
  })
}

onMounted(() => {
  fetchData()
})
</script>

<template>
  <div class="container">
    <dx-list
      v-model:loading="loading"
      :pullup="execute"
      :is-end="isEnd"
      :is-empty="isEmpty"
      :pull-down-refresh="_refresh"
    >
      <focus-list v-if="restData?.idol?.length" :items="restData.idol" />
      <div class="px-1 mb-1">
        <dx-ads :list="restData?.banner" />
      </div>
      <template v-if="item.type === 'recommend'">
        <!-- 推荐 -->
        <recommend-type :items="restData?.widget" class="my-1" />
        <!-- <rank-list /> -->
      </template>
      <div
        class="dx-grid-1"
      >
        <template v-if="item.type === 'feature' || item.type === 'original'">
          <video-card
            v-for="(card, index) in listData"
            :key="index"
            :show-comment="false"
            :item="card"
          >
            <template #cover>
              <div class="absolute right-0.5 top-0.5 text-tiny">
                <span v-if="card.is_feature === 1" class="dx-feature-tag">精品</span>
                <span v-if="card.is_original === 1" class="dx-original-tag">原创</span>
              </div>
            </template>
          </video-card>
        </template>
        <template v-else-if="item.type === 'v2206_list_with_mv'">
          <two-column-item v-for="(_item, index) in listData" :key="index" :item="_item" />
        </template>
        <template v-else>
          <feature-item
            v-for="(_item, index) in listData"
            :key="index"
            :data="_item"
            :type="item.type"
            @share="openShareDialog"
          />
        </template>
      </div>
    </dx-list>
    <!-- 分享弹框 -->
    <share-dialog v-model:show="shareDialogVisiable" :data="shareData" />
  </div>
</template>

<style lang="postcss" scoped>
.dx-feature-tag,
.dx-original-tag {
  color: #fff;
  padding: 2px 6px;
}
.dx-feature-tag {
  background: linear-gradient(to right, #ff7606, #ff1086);
}
.dx-original-tag {
  background: #007eff;
}
</style>
