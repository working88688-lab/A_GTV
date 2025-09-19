<script setup lang="ts">
import type { ApiLike, BannerItem, RecommendList, TabItem } from '~/types'

const props = defineProps<{
  item: TabItem
  active?: boolean
  type?: string
}>()
const __ = useNuxtApp()
const globalStore = useGlobalStore()
const { mv_nag_tab } = globalStore.homeConfig
const sort = ref(mv_nag_tab?.[0].name)
const banners = ref<BannerItem[]>([])
const mid_style_category = ref<any[]>([])
const mid_style_recommend = ref<any[]>([])

const is_recommend = props.item.name === '推荐'

const videoList = ref<RecommendList[]>([])
const { listData, execute, loading, refresh, result, isEnd, page } = useFetchGtvList<any>({
  api: getCurrentTabData(props.item.api) as unknown as ApiLike,
  params: {
    ...(props.item?.params ?? {}),
  },
  success() {
    if (result.value.data?.banner?.length) {
      banners.value = result.value.data.banner
    }

    if (!mid_style_category.value.length && result.value.data?.mid_style_category?.length) {
      mid_style_category.value = result.value.data.mid_style_category
    }

    if (!mid_style_recommend.value.length && result.value.data?.mid_style_recommend?.length) {
      mid_style_recommend.value = result.value.data.mid_style_recommend
    }
    videoList.value = result.value.data.items
  },
  immediate: true,
  startRefreshEmptyData: false,
  fields: is_recommend ? 'bot_style_one' : 'bot_style_two',
  usePageSize: false,
})

const restData = computed(() => result.value.data)
// 获取数据
function getCurrentTabData(url: string) {
  return __.$Api.createGtvApi({ url, method: 'post' })
}
// huan
function handlePage(item: RecommendList) {
  page.page = Number(page.page) + 1

  const params = {
    tabId: item.tabId,
    page: page.page,
  }
  __.$Api.gtvHome.getHomeByCat(params).then((res) => {
    // console.log(res);
    const { list } = res.data
    if (list.length) {
      item.item = list
    }
  })
}

// 切换tab
function onClickTab(data: any) {
  refresh({
    sort: data.name,
    ...(props.item?.params ?? {}),
  })
}

useEmitterListener('cache', async (cacheData) => {
  if (cacheData.module === 'user') {
    const { data } = cacheData
    listData.value = listData.value.map((item) => {
      return item.user.uid === data.uid
        ? {
            ...item,
            user: {
              ...item.user,
              ...data,
            },
          }
        : item
    })
  }
  if (cacheData.module === 'like') {
    const { data: _data } = cacheData
    listData.value = listData.value.map((item) => {
      return item.id === _data.id
        ? {
            ...item,
            is_like: _data.is_follow,
            like: _data.like_num,
          }
        : item
    })
  }
})
</script>

<template>
  <div class="container">
    <dx-list
      v-model:loading="loading"
      :pullup="execute"
      :is-end="isEnd"
      :pull-down-refresh="refresh"
    >
      <!-- 广告 -->
      <dx-ads v-if="restData?.ads?.length" class="mt-2.5 px-2.2" :list="restData?.ads" />

      <!-- 标签 -->
      <dx-labels v-if="mid_style_category.length" class="px-2.2" :items="mid_style_category.slice(0, 12)" />

      <!-- 金刚区 mid_style_recommend -->
      <recommend-type v-if="mid_style_recommend.length" :items="mid_style_recommend" class="mb-2.2 px-2.2" />

      <!-- 精选推荐 -->
      <template v-if="restData?.mei_ri?.item?.length">
        <dx-more-link more-text="查看更多" to="/home/daily-recommend" class="px-2.2">
          <template #title>
            <b class="text-white mr-1.5 text-normal">{{ restData?.mei_ri?.name || '' }}</b>
            <span class="text-base6 text-sm">{{ restData?.mei_ri?.subName || '' }}</span>
          </template>
        </dx-more-link>
        <!-- 精选推荐列表 -->
        <video-list-cover class="mt-1.5 px-2.2" :list="restData?.mei_ri.item" />
      </template>

      <!-- 热门剧集 -->
      <template v-if="restData?.hot_topic?.item?.length">
        <dx-more-link class="mt-1.5 px-2.2" more-text="查看更多" to="/home/filter-page?type=0">
          <template #title>
            <b class="text-white mr-1.5 text-normal">热门剧集</b>
          </template>
        </dx-more-link>
        <!-- 热门剧集list -->
        <dx-x-list :scrollbar="false" class="mt-1.5 px-2.2">
          <div class="hot-series flex">
            <episodes-item v-for="el in restData.hot_topic.item" :item="el" />
          </div>
        </dx-x-list>
      </template>

      <!-- 榜单 -->
      <rankings v-if="restData?.rank?.length" :data="restData?.rank" class="mt-2.5 px-2.2" />

      <!-- 广告 -->
      <dx-ads v-if="restData?.ads?.length" :list="restData?.ads" class="mt-2.5 px-2.2" />

      <template v-if="is_recommend">
        <!-- 遍历list -->
        <div v-for="el in listData" :key="`${el.type}-${el.tabId}`" class="recommend-wrapper">
          <template v-if="el.list?.length">
            <dx-more-link :to="`/home/recommend?tabId=${el.id}&${format_url_params({ name: el.title })}`" class="px-2.2 mt-2">
              <template #title>
                <b class="text-white mr-1.5 text-normal">
                  {{ el.title }}
                </b>
              </template>
            </dx-more-link>
            <video-list-cover class="mt-2 px-2.2" :list="el.list" />
            <div class="btn-box mt-2.5 flex justify-between text-xl px-2.2">
              <dx-link to="/my/vip" class="flex-1 flex-center recommend-btn vip">
                <img src="~/assets/images/home/recommend/btn-vip.png" alt="">
                <span>开通VIP免费看</span>
              </dx-link>
              <div class="flex-1 flex-center recommend-btn change" @click="handlePage(el)">
                <img src="~/assets/images/home/recommend/btn-change.png" alt="">
                <span>换一换</span>
              </div>
            </div>
          </template>
        </div>
      </template>
      <template v-else>
        <dx-tabs
          v-model:active="sort"
          theme="line"
          class="common-tab mt-2.2"
          @click-tab="onClickTab"
        >
          <van-tab
            v-for="el in mv_nag_tab"
            :key="el.sort"
            :title="el.name"
            :name="el.sort"
          />
        </dx-tabs>
        <!-- 列表 -->
        <video-list-cover class="mt-2 px-2.2" :list="listData" />
      </template>
    </dx-list>
  </div>
</template>

<style lang="less" scoped>
.hot-series {
  gap: 9px;
}

.recommend-wrapper {
  :deep(.dx-more-link--title) {
    padding-left: 0;

    &::before {
      display: none;
    }
  }

  .btn-box {
    gap: 13px;

    .recommend-btn {
      height: 40px;
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      gap: 4px;
      padding: 10px 0;
      object-fit: contain;
      border-radius: 20px;
      border: solid 0.5px rgba(141, 189, 255, 0.17);

      img {
        width: 32px;
        height: 32px;
      }
    }

    .vip {
      color: var(--vip-active-color);
      background-image: linear-gradient(to left, rgba(255, 218, 51, 0.1), rgba(255, 184, 0, 0.3) 0%);
    }

    .change {
      color: var(--dx-base6-color);
      background-color: #2e2e2e;
    }
  }
}

.common-tab {
  :deep(.van-tabs__nav) {
    padding-left: 0;
    padding-right: 0;

    .van-tab {
      padding-left: 16px;
      padding-right: 12px;
    }
  }
}
</style>
