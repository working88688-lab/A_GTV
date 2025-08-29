<script setup lang="ts">

const route = useRoute()
const globalStore = useGlobalStore()

const affect = ref(false)
const data = ref()
const { listData, execute, loading, refresh, result, isEnd, isEmpty } = useFetchGtvList<any>({
  api: '/api/drama/getByType',
  params: {
    type: route.query.type
  },
  fields: 'data',
  subFields: 'item',
  immediate: true,
  success() {
    data.value = {
      ...result.value?.data?.data ?? {},
      item: Array.isArray(listData.value) ? [...listData.value] : []
    }
  }
})

onMounted(() => {
  globalStore.navbarTitle = route.query.label as string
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
    :hasTabs="false"
    :is-empty="isEmpty"
    :is-end="isEnd"
    :loading="affect"
  >
    <template #list>
      <dx-image v-if="result?.data?.data?.cover_url" :src="result?.data?.data?.cover_url" />
      <danmei-list v-if="data" :data="data"/>
    </template>
  </dx-list-view>
</template>

<style lang="less" scoped></style>
