<script setup lang="ts">
import type {Category, HomeCategoryItem, FilterPageItem} from '~/types'


const route = useRoute()
const globalStore = useGlobalStore()
const affect = ref(false)
const checkData = ref<Category[]>([])
const videoList = ref<FilterPageItem[]>([])
const filterData = ref<Record<string, string>>({})

const pageType = computed(() => Number(route.query.type))

const defaultCategory = ref<HomeCategoryItem>({
  label: route.query.label as string || '',
  value: route.query.value as string || ''
})

const { execute, loading, refresh, result, isEnd, isEmpty } = useFetchGtvList<any>({
  api: ['api/drama/filtertopic', 'api/mvnew/filtermv'][pageType.value],
  params: {},
  success() {
    // console.log(result.value, 999);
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
  globalStore.setNavbarTitle(pageType.value == 1 ? '视频' : '剧集')
  
})

</script>

<template>
  <div class="filter-wrapper px-1.5">
    <dx-check v-for="item in checkData" :defaultSelect="defaultCategory" :data="item" @change="fetchData"/>

    <!-- list -->
    <dx-list :pull-down-refresh="refresh" :loading="loading" :is-empty="isEmpty" :is-end="isEnd">
      <div class="filter-list dx-grid-2">
        <dx-stack-link
          v-for="item in videoList"
          :id="item.id"
          :item="item"
          class="mb-1 flex w-full flex-col items-center last:mb-0"
        >
          <dx-cover class="card-item-thumb mr-1" :poster="item.image_url">
            <div class="card-info text-sm text-base3">
              <span>{{ $Utils.formatNumber(pageType == 1 ? item.rating : item.play_count) }}次播放</span>
              <span>{{ pageType == 1 ? item.duration_str : `更新至第${item.video_count}集` }}</span>
            </div>
          </dx-cover>
          <div class="filter-title text-base3 text-base w-full py-[8px]">{{ item.title }}</div>
        </dx-stack-link>
      </div>
    </dx-list>
    
  </div>
</template>


<style lang="less" scoped>
.filter-list {
  padding: 0;
  gap: 0 0.25rem;
}
.card-item-thumb {
  position: relative;
  width: 171px;
  height: 218px;

  .card-info {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 30px;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0));
    padding: 0 10.5px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}
.filter-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
