<script setup lang="ts">
const route = useRoute()
const globalStore = useGlobalStore()

const affect = ref(false)
const videoList = ref<any[]>([])

const { listData, execute, loading, refresh, result, isEnd, isEmpty, page } = useFetchGtvList<any>({
  api: '/api/mvnew/listOfTab',
  params: {
    tabId: route.query.tabId,
  },
  success() {
    const data = result.value.data

    if (page.page === 1) {
      videoList.value = [...data.list]
    }
    else {
      videoList.value?.push(...data.list)
    }
  },
})

const { key } = useKeepAlive({
  active() {
    globalStore.navbarTitle = route.query.name as string
    execute({ tabId: route.query.tabId })
  },
  reset() {
    globalStore.navbarTitle = ''
    listData.value = []
  },
})
</script>

<template>
  <dx-list-view
    ref="list"
    :key="key"
    :list-props="{
      loading,
      isEnd,
      pullDownRefresh: refresh,
      pullup: execute,
      showEnd: false,
      isEmpty,
    }"
    :is-empty="isEmpty"
    :is-end="isEnd"
    :loading="affect"
    class="px-[11px]"
  >
    <template #list>
      <feature-item
        v-for="item in listData"
        :key="item.id"
        :data="item"
        type="home"
        class="block mb-3.5"
      />
    </template>
  </dx-list-view>
</template>

<style lang="less" scoped></style>
