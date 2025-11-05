<script setup lang="ts">
import type { ApiLike, BannerItem, HotTopic, MeiRi, RankItem, RecommendList, TabItem } from '~/types'

const props = defineProps<{
  item: TabItem
  active?: boolean
  type?: string
}>()
const __ = useNuxtApp()
const { mv_nag_tab } = storeToRefs(useGlobalStore())
const sort = ref(mv_nag_tab.value?.[0].name)
const banners = ref<BannerItem[]>([])
const mid_style_category = ref<any[]>([])
const mid_style_recommend = ref<any[]>([])
const hot_topic = ref<HotTopic>()
const mei_ri = ref<MeiRi>()
const rank = ref<RankItem[]>([])

const is_recommend = props.item.name === '推荐'

const { listData, execute, loading, refresh, result, isEnd, page } = useFetchList<any>({
  api: getCurrentTabData(props.item.api) as unknown as ApiLike,
  params: {
    ...(props.item?.params ?? {}),
  },
  success() {
    const { data } = result.value
    if (data?.banner?.length) {
      banners.value = data.banner
    }

    if (!mid_style_category.value.length && data?.mid_style_category?.length) {
      mid_style_category.value = data.mid_style_category
    }

    if (!mid_style_recommend.value.length && data?.mid_style_recommend?.length) {
      mid_style_recommend.value = data.mid_style_recommend
    }

    if (!hot_topic.value?.item?.length && data?.hot_topic?.item?.length) {
      hot_topic.value = data?.hot_topic
    }

    if (!mei_ri.value?.item?.length && data?.mei_ri?.item?.length) {
      mei_ri.value = data?.mei_ri
    }

    if (!rank.value.length && data?.rank?.length) {
      rank.value = data.rank
    }
  },
  immediate: true,
  startRefreshEmptyData: false,
  fields: is_recommend ? 'bot_style_one' : 'bot_style_two',
  usePageSize: false,
})

// 获取数据
function getCurrentTabData(url: string) {
  return __.$Api.createApi({ url, method: 'post' })
}
// huan
function handlePage(item: RecommendList) {
  page.page = Number(page.page) + 1

  const params = {
    tabId: item.tabId,
    page: page.page,
  }
  __.$Api.home.getHomeByCat(params).then((res) => {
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
      <dx-ads v-if="banners?.length" class="px-2.2" :list="banners" />

      <!-- 标签 -->
      <dx-labels v-if="mid_style_category.length" class="px-2.2" :items="mid_style_category.slice(0, 12)" />

      <!-- 金刚区 mid_style_recommend -->
      <recommend-type v-if="mid_style_recommend.length" :items="mid_style_recommend" class="mb-2.2 px-2.2" />

      <!-- 精选推荐 -->
      <template v-if="mei_ri?.item?.length">
        <dx-more-link
          more-text="查看更多"
          to="/home/daily-recommend"
          class="px-2.2"
        >
          <template #title>
            <b class="text-white mr-1.5 text-normal">{{ mei_ri?.name || '' }}</b>
            <span class="text-base6 text-sm">{{ mei_ri?.subName || '' }}</span>
          </template>
        </dx-more-link>
        <!-- 精选推荐列表 -->
        <video-list-cover class="mt-1.5 px-2.2" :list="mei_ri.item" />
      </template>

      <!-- 热门剧集 -->
      <template v-if="hot_topic?.item?.length">
        <dx-more-link
          class="mt-2.5 px-2.2"
          more-text="查看更多"
          to="/home/filter-page?type=0"
          :border="false"
        >
          <template #title>
            <b class="text-white mr-1.5 text-normal">热门剧集</b>
          </template>
        </dx-more-link>
        <!-- 热门剧集list -->
        <dx-x-list :scrollbar="false" class="mt-1.5 mx-2.2">
          <div class="hot-series flex">
            <episodes-item v-for="el in hot_topic.item" :item="el" />
          </div>
        </dx-x-list>
      </template>

      <!-- 榜单 -->
      <rankings v-if="rank?.length" :data="rank" class="mt-2.5 ml-2.2" />

      <!-- 广告 -->
      <!-- <dx-ads v-if="banners.length" :list="banners" class="mt-2.5 px-2.2" /> -->

      <template v-if="is_recommend">
        <!-- 遍历list -->
        <div v-for="el in listData" :key="`${el.type}-${el.tabId}`" class="recommend-wrapper mt-2.5">
          <template v-if="el.list?.length">
            <dx-more-link
              :to="`/tag?_type=home&construct_id=${el.id}&has_sort=${el.has_tab}&${format_url_params({ title: el.title })}`"
              class="px-2.2"
              :border="false"
            >
              <template #title>
                <b class="text-white mr-1.5 text-normal">
                  {{ el.title }}
                </b>
              </template>
            </dx-more-link>
            <video-list-cover class="mt-2 px-2.2" :list="el.list" />
          </template>
        </div>
      </template>
      <template v-else>
        <dx-tabs
          v-model:active="sort"
          theme="line"
          class="common-tab"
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
        <video-list-cover class="mt-2.2 px-2.2" :list="listData" />
      </template>
    </dx-list>
  </div>
</template>

<style lang="less" scoped>
.container {
  :deep(.dx-more-link) {
    .dx-more-link--title {
      line-height: 20px;
    }

    .nuxt-icon {
      font-size: 18px !important;
    }
  }
}

.hot-series {
  gap: 9px;
}

.recommend-wrapper {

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
