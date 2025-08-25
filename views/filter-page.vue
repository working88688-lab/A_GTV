<script setup lang="ts">
import type { Category, CategoryItem } from '~/types'


const route = useRoute()
const globalStore = useGlobalStore()
const affect = ref(false)

const checkData: Category[] = [
  {
    name: 'order', 
    items:[
      {value: '', label: '最新'},
      {value: 'play_count', label: '最热'},
      {value: 'like_count', label: '最赞'},
    ] 
  },
  {
    name: 'type',
    items: [
      {value: '', label: '类型'},
      {value: '校园', label: '校园'},
      {value: '爱情', label: '爱情'},
    ]
  },
]

const pageType = computed(() => Number(route.query.type))


const { listData, execute, loading, refresh, result, isEnd, isEmpty } = useFetchList<any>({
  api: ['api/drama/filtertopic', 'api/mvnew/filtermv'][pageType.value],
  params: {},
  success() {

  },
})

function fetchData(val: CategoryItem) {
  console.log(val);
  // return execute({})
}

onMounted(function() {
  execute({})
  // 设置标题
  globalStore.setNavbarTitle(pageType.value == 1 ? '视频' : '剧集')
  
})

</script>

<template>
  <div class="filter-wrapper px-1.5">
    <dx-check v-for="item in checkData" :data="item" @change="fetchData"/>

    <!-- list -->
    <dx-list :pull-down-refresh="refresh" :loading="loading" :is-empty="isEmpty">
      <div class="filter-list dx-grid-2">
        <dx-stack-link
          v-for="item in listData"
          :id="item.id"
          :item="item"
          class="mb-1 flex w-full flex-col items-center last:mb-0"
        >
          <dx-cover class="card-item-thumb mr-1" :poster="item.thumb_cover">
            <div class="card-info">
              <span>{{ $Utils.formatNumber(pageType == 1 ? item.rating : item.play_count) }}次播放</span>
              <span>{{ pageType == 1 ? item.duration_str : `更新至第${item.video_count}集` }}</span>
            </div>
          </dx-cover>
          <div class="filter-title">{{ item.title }}</div>
        </dx-stack-link>
      </div>
    </dx-list>
    
  </div>
</template>


<style lang="less" scoped>

</style>