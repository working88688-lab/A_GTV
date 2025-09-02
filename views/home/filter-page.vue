<script setup lang="ts">
import type {Category, HomeCategoryItem, FilterPageItem} from '~/types'


const route = useRoute()
const globalStore = useGlobalStore()
const affect = ref(false)
const checkData = ref<Category[]>([])
const videoList = ref<FilterPageItem[]>([])
const filterData = ref<Record<string, string>>({})

const isVideo = computed(() => Number(route.query.type) === 1)

const defaultCategory = ref<HomeCategoryItem>({
  label: route.query.label as string || '',
  value: route.query.value as string || ''
})

const { execute, loading, refresh, result, isEnd, isEmpty } = useFetchGtvList<any>({
  api: ['api/drama/filtertopic', 'api/mvnew/filtermv'][Number(route.query.type)],
  params: {},
  success() {
    const {data} = result.value
    checkData.value = data.category
    videoList.value = data.list
  },
})

function fetchData(data: {val: string, name: string}) {
  filterData.value[data.name] = data.val
  console.log(filterData.value)
  refresh(filterData.value)
}

onMounted(function() {
  execute(defaultCategory.value.label ? {[defaultCategory.value.label]: defaultCategory.value.value} : {})
  // 设置标题
  globalStore.setNavbarTitle(isVideo.value ? '视频' : '剧集')
})

</script>

<template>
  <div class="filter-wrapper px-1.5">
    <dx-check v-for="item in checkData" :defaultSelect="defaultCategory" :data="item" @change="fetchData"/>

    <!-- list -->
    <dx-list :pull-down-refresh="refresh" :loading="loading" :is-empty="isEmpty" :is-end="isEnd">
      <div class="filter-list dx-grid-2">
        <filter-item v-for="item in videoList" :item="item" :is-video="isVideo"/>
      </div>
    </dx-list>
  </div>
</template>


<style lang="less" scoped>
.filter-list {
  padding: 0;
  gap: 0 0.25rem;
}

:deep(.van-nav-bar__right) {
  .cursor-pointer {
    display: flex;
    color: var(--dx-base8-color);
  }
}
</style>
