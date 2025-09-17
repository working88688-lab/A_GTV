<script setup lang="ts">
const tabList = [
  { title: '推荐', id: 1 },
  { title: '中文', id: 2 },
  { title: '新主播', id: 3 },
  { title: '热播', id: 4 },
  { title: '热播', id: 5 },
  { title: '热播', id: 6 },
]
const restData = ref()
const { key, activeTab } = useKeepAlive({
  active: () => {
  },
})

const { listData, execute, loading, refresh, result, isEnd, isEmpty } = useFetchGtvList<any>({
  api: 'api/mvnew/listOfLatest',
  params: {
    tabId: 0,
  },
  immediate: true,
  success() {
    const { tags_list, ...rest } = result.value.data
    restData.value = {
      ...rest,
    }
  },
})

// 切换tab
function onClickTab(data: any) {
  console.log(data)
}
</script>

<template>
  <div :key="key" class="container">
    <dx-list
      :loading="loading"
      :is-empty="isEmpty"
      :is-end="isEnd"
      :pull-down-refresh="refresh"
    >
      <dx-tabs
        v-model="activeTab"
        shrink
        theme="line"
        @click-tab="onClickTab"
      >
        <van-tab v-for="item in tabList" :title="item.title" />
      </dx-tabs>

      <!-- 广告 -->
      <dx-ads v-if="restData?.banner?.length" class="px-2.2 mt-1" :list="restData?.banner" />

      <!-- 列表 -->
      <div class="list-content px-2.2">
        <dx-more-link class="mb-1.5" more-text="查看更多" to="/">
          <template #title>
            <b class="text-white mr-1.5 text-normal">中文</b>
            <span class="text-sm text-base6">各类主播，你喜欢哪一款</span>
          </template>
        </dx-more-link>
        <div class="dx-grid-2 px-0">
          <live-item v-for="(item, _index) in listData" :key="item.id + _index" :item="item" />
        </div>
      </div>
    </dx-list>
  </div>
</template>

<style lang="less" scoped>

</style>
