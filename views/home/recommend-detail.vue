<script setup lang="ts">

const route = useRoute()
const globalStore = useGlobalStore()

const affect = ref(false)
const videoList = ref<any[]>([])

const { execute, loading, refresh, result, isEnd, isEmpty, page } = useFetchGtvList<any>({
  api: '/api/mvnew/listOfTab',
  params: {
    tabId: route.query.tabId
  },
  success() {
    const data = result.value.data
    
    if (page.page == 1) {
      videoList.value = [...data.list]
    } else {
      videoList.value?.push(...data.list)
    }
  },
})

onMounted(() => {
  globalStore.navbarTitle = route.query.name as string
  execute({})
})
</script>


<template>
  <dx-list-view
    ref="list"
    :list-props="{
      loading: loading,
      isEnd: isEnd,
      pullDownRefresh: refresh,
      pullup: execute,
      showEnd: false,
      isEmpty: isEmpty,
    }"
    :is-empty="isEmpty"
    :is-end="isEnd"
    :loading="affect"
    class="px-[11px]"
  >
    <template #list>
      <feature-item v-for="item in videoList" :data="item" type="home" class="block mb-3.5"/>
    </template>
  </dx-list-view>
</template>

<style lang="less" scoped></style>