<script setup lang="ts">
import type { Category, FilterPageItem, HomeCategoryItem } from '~/types'

const route = useRoute()
const globalStore = useGlobalStore()
const affect = ref(false)
const checkData = ref<Category[]>([])
const videoList = ref<FilterPageItem[]>([])
const filterData = ref<Record<string, string>>({})

const pageType = computed(() => Number(route.query.type))
const isVideo = computed(() => Number(route.query.type) === 1)

const defaultCategory = ref<HomeCategoryItem>({
  label: route.query.label as string || '',
  value: route.query.value as string || '',
})

const { listData, execute, loading, refresh, result, isEnd, isEmpty } = useFetchList<any>({
  api: ['api/drama/filtertopic', 'api/mvnew/filtermv'][pageType.value],
  params: {},
  success() {
    const { data } = result.value
    if (data.category.length) {
      checkData.value = data.category
    }
  },
})

function fetchData(data: { val: string, name: string }) {
  filterData.value[data.name] = data.val
  refresh(filterData.value)
}
function getCurrentId(item: any) {
  if (item.mv_id_ary?.length && !isVideo.value) {
    return item.mv_id_ary[0]
  }
  return item.id
}

function load() {
  return execute(defaultCategory.value.label ? { [defaultCategory.value.label]: defaultCategory.value.value } : {})
}

onMounted(() => {
  refresh(defaultCategory.value.label ? { [defaultCategory.value.label]: defaultCategory.value.value } : {})
  // 设置标题
  globalStore.setNavbarTitle(isVideo.value ? '视频' : '耽美')
})

onUnmounted(() => {
  globalStore.setNavbarTitle('')
})
</script>

<template>
  <div class="container px-1.5">
    <dx-check
      v-for="item in checkData"
      :data="item"
      :default-select="defaultCategory"
      @change="fetchData"
    />
    <!-- list -->
    <dx-list
      :loading="loading"
      :is-empty="isEmpty"
      :is-end="isEnd"
      :pull-down-refresh="refresh"
      :pullup="load"
      class="flex-1"
    >
      <div class="filter-list dx-grid-2">
        <dx-stack-link
          v-for="item in listData"
          :id="getCurrentId(item)"
          :item="item"
          class="mb-2.1 flex w-full flex-col items-center last:mb-0"
        >
          <dx-cover :class="`card-item-thumb mr-1 ${isVideo ? 'video' : ''}`" :poster="item[isVideo ? 'cover_thumb_url' : 'image_url']">
            <div class="card-info text-sm text-base3">
              <span>{{ $Utils.formatNumber(isVideo ? item.rating : item.play_count) }}次播放</span>
              <span>{{ isVideo ? item.duration_str : `更新至第${item.video_count}集` }}</span>
            </div>
          </dx-cover>
          <div class="filter-title text-base3 text-base w-full py-[8px]">
            {{ item.title }}
          </div>
          <div v-if="isVideo" class="flex w-full">
            <dx-avatar-info :item="item.user" :avatar-props="{ size: 0.64 }" />
          </div>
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

  &.video {
    height: 96px;
  }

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

:deep(.van-nav-bar__right) {
  .cursor-pointer {
    display: flex;
    color: var(--dx-base8-color);
  }
}
</style>
