<script setup lang="ts">
// const props = defineProps<{}>()
const globalStore = useGlobalStore()

const affect = ref(false)
const activeTab = ref()
const scrollPosition = ref({
  0: 0,
  1: 0,
  2: 0,
  3: 0,
  4: 0,
})
const { listData, execute, loading, refresh, result, isEnd, isEmpty } = useFetchList<any>({
  api: 'api/test',
  params: {},
  success() {
  },
})

function onScroll(e: number) {
  // @ts-ignore
  scrollPosition.value[activeTab.value] = e
}
async function onTabchange() {
  // console.log(activeTab.value);
  fetchData()
}
function fetchData() {
  return execute({})
}

onMounted(() => {
  // 设置标题
  globalStore.setNavbarTitle('乱伦')
  fetchData()
})

onUnmounted(() => {
  globalStore.setNavbarTitle('')
})
</script>

<template>
  <dx-list-view
    ref="list"
    :list-props="{
      loading,
      isEnd,
      pullDownRefresh: refresh,
      pullup: execute,
      showEnd: false,
      isEmpty: false,
    }"
    :is-empty="isEmpty"
    :is-end="isEnd"
    :scroll-handler="onScroll"
    :loading="affect"
  >
    <template #tabs>
      <dx-tabs
        v-model:active="activeTab"
        theme="line"
        center
        static
        @change="onTabchange"
      >
        <van-tab v-for="item in globalStore.labelList" :title="item.title" />
      </dx-tabs>
    </template>
    <template #list>
      <!-- 列表 -->
      <video-list-cover :list="listData" />
    </template>
  </dx-list-view>
</template>

<style lang="less" scoped></style>
