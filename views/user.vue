<script setup lang="ts">
import type { DanMeiItem, PostItem, UserInfo, VideoItem } from '~/types'
// import { vSwipe } from '@utils/directives/v-swipe'

const __ = useNuxtApp()
const route = useRoute()
const uid = computed(() => route.query.uuid)

const {
  data: userInfo,
  loading,
  execute: getUserInfo,
} = useGtvFetch<UserInfo>({
  api: '/api/users/getUserHome',
  params: {
    to_uid: uid.value
  },
  success() {
    nextTick(() => {
      // setNavbarTitle(userInfo.value?.nickname)
    })
  },
})

// 购买
const {
  listData: buys,
  loading: buyLoading,
  isEmpty: buyEmpty,
  isEnd: buyEnd,
  execute: buyMore,
  result: buysResult,
  reset: restBuys,
  refresh: refreshBuys,
} = useFetchGtvList<VideoItem>({
  api: '/api/users/videos',
  params: {
    uid: uid.value
  }
})
// 收藏
const {
  listData: collects,
  loading: collectLoading,
  isEmpty: collectEmpty,
  execute: collectMore,
  reset: restCollects,
  refresh: refreshCollects,
} = useFetchGtvList<VideoItem>({
  api: '/api/users/videos',
  params: {
    uid: uid.value
  },
})
// 视频
const {
  listData: videos,
  loading: videoLoading,
  isEmpty: videoEmpty,
  isEnd: videoEnd,
  execute: videoMore,
  result: videosResult,
  reset: restVideos,
  refresh: refreshVideos,
} = useFetchGtvList<VideoItem>({
  api: '/api/users/videos',
  params: {
    uid: uid.value
  },
})
// 剧集
const {
  listData: episodes,
  loading: episodesLoading,
  isEmpty: episodesEmpty,
  execute: episodesMore,
  reset: restEpisodes,
  refresh: refreshEpisodes,
} = useFetchGtvList<DanMeiItem>({
  api: '/api/usertopic/list_topic',
  params: {
    uid: uid.value
  },
})
// 帖子
const {
  listData: posts,
  loading: postLoading,
  isEmpty: postEmpty,
  isEnd: postEnd,
  execute: postMore,
  reset: restPosts,
  refresh: refreshPosts,
} = useFetchGtvList<PostItem>({
  api: '/api/users/videos',
  params: {
    uid: uid.value
  },
})

const renderedMap = new Map<any, any>()
const scrollPosition = ref({
  0: 0,
  1: 0,
  2: 0,
  3: 0,
  4: 0,
})
function reset() {
  restBuys()
  restCollects()
  restVideos()
  restEpisodes()
  restPosts()
  scrollPosition.value = {
    0: 0,
    1: 0,
    2: 0,
    3: 0,
    4: 0,
  }

  renderedMap.clear()

  listRef.value?.resetScroll?.()
}

// get Vip
function getVip(vip: number) {
  return ['', '月度会员', '季度会员', '年度会员', '永久会员'][vip || 0]
}

function search() {

} 

const { key, activeTab } = useKeepAlive({
  getKey: () => uid.value,

  reset,

  deactivated: () => {
    return key.value !== uid.value
  },

  active: () => {
    getUserInfo({
      uid: uid.value,
    })
    refreshBuys({
      uid: uid.value,
    })
  },

  effect() {
    // setNavbarTitle(userInfo.value?.nickname)
  },
})

function onSwipe(d: 'left' | 'right') {
  if (d === 'left' && activeTab.value < 4) {
    activeTab.value += 1
    onTabchange()
  }

  if (d === 'right' && activeTab.value > 0) {
    activeTab.value -= 1
    onTabchange()
  }
}
const listRef = useTemplateRef('list')

const tabConfig = computed(() => {
  switch (activeTab.value) {
    case 0:
      return {
        loading: buyLoading.value,
        isEmpty: buyEmpty.value,
        isEnd: buyEnd.value,
        execute: () => buyMore({
          uid: uid.value
        }),
        result: buysResult,
        reset: restBuys,
        refresh: () => refreshBuys({
          uid: uid.value,
        }),
      }
    case 1:
      return {
       loading: collectLoading.value,
        isEmpty: collectEmpty.value,
        isEnd: true,
        execute: () => collectMore({ uid: uid.value }),
        reset: restCollects,
        refresh: () => refreshCollects({ uid: uid.value }),
      }
    case 2:

      return {
        loading: videoLoading.value,
        isEmpty: videoEmpty.value,
        isEnd: videoEnd.value,
        execute: () => videoMore({
          uid: uid.value
        }),
        result: videosResult,
        reset: restVideos,
        refresh: () => refreshVideos({
          uid: uid.value,
        }),
      }

    case 3:
      return {
        loading: episodesLoading.value,
        isEmpty: episodesEmpty.value,
        isEnd: true,
        execute: () => episodesMore({ uid: uid.value }),
        reset: restEpisodes,
        refresh: () => refreshEpisodes({ uid: uid.value }),
      }

    case 4:
      return {
        loading: postLoading.value,
        isEmpty: postEmpty.value,
        isEnd: postEnd.value,
        execute: () => postMore({ aff: userInfo.value.aff }),
        reset: restPosts,
        refresh: () => refreshPosts({ aff: userInfo.value.aff }),
      }
    default:
      break
  }

  return {
    loading: videoLoading.value,
    isEmpty: videoEmpty.value,
    isEnd: videoEnd.value,
    execute: () => videoMore({
      uid: uid.value
    }),
    result: videosResult,
    reset: restVideos,
    refresh: () => refreshVideos({
      uid: uid.value,
    }),
  }
})

function onScroll(e: number) {
  // @ts-ignore
  scrollPosition.value[activeTab.value] = e
}

const globalStore = useGlobalStore()

const affect = ref(false)

async function onTabchange() {
  if (!renderedMap.get(activeTab.value)) {
    affect.value = true
    renderedMap.set(activeTab.value, 1)

    return tabConfig.value.refresh().finally(() => {
      affect.value = false
    })
  }
  await nextTick()
  setTimeout(() => {
    // @ts-ignore
    const cachedScrollHeight = scrollPosition.value[activeTab.value]
    const strickyBar = document.querySelector('.tabs-stricky-bar')
    const strickyBarRect = strickyBar?.getBoundingClientRect()
    const top = strickyBarRect?.top ?? 0
    if (cachedScrollHeight && Math.abs(Math.floor(top) - Math.floor(1.3333 * globalStore.rootFontSize)) <= 1) {
      listRef.value?.scrollTo(cachedScrollHeight)
    }
  })
}
</script>

<template>
  <dx-list-view
    v-if="key"
    ref="list"
    class="user-wrapper"
    :key="key"
    :list-props="{
      loading: tabConfig.loading,
      isEnd: tabConfig.isEnd,
      pullDownRefresh: tabConfig.refresh,
      pullup: tabConfig.execute,
      showEnd: false,
      isEmpty: false,
    }"
    :is-empty="tabConfig.isEmpty"
    :is-end="tabConfig.isEnd"
    :scroll-handler="onScroll"
    :loading="affect"
    @swipe="onSwipe"
  >
    <template #header>
      <dx-spin v-show="loading" />
      <div class="user-info-header">
        <div class="user_info_box mb-2.5">
          <div class="thumb">
            <div class="user_thumb">
              <dx-vip-icon class="absolute bottom-[-2px] right-0" :value="userInfo.vip_level" />
              <dx-image :src="userInfo?.avatar_url" />
            </div>
          </div>
          <div class="user_info_right">
            <!-- 信息 -->
            <div class="user_info flex items-center gap-0.5">
              <b class="nickname text-xl">{{ userInfo?.nickname }}</b>
              <span :class="`vip_type type_${userInfo?.vip_level}`">{{ getVip(userInfo?.vip_level) }}</span>
              <span class="creator">创作者Lv{{ userInfo?.auth_level }}</span>
            </div>
            <div class="id_item mb-[5px] text-mini text-base6">ID:{{ userInfo?.uid }}</div>
            <div class="number_info text-mini">
              <div class="number_item">
                粉丝·{{ $Utils.formatNumber(userInfo?.fans_count) }}
              </div>
              <div class="line"></div>
              <div class="number_item">关注·{{ $Utils.formatNumber(userInfo?.followed_count) }}</div>
              <div class="line"></div>
              <div class="number_item">获赞·{{ $Utils.formatNumber(userInfo?.fabulous_count) }}</div>
            </div>
          </div>
        </div>

        <!-- 简介 -->
        <div class="user_tips line-clamp-2 px-2.2 text-normal mb-2.1">
          简介：{{ userInfo?.person_signnatrue || '他还没有自我介绍～' }} 
          <span v-if="userInfo?.person_signnatrue.length > 33" class="text-sm text-primary">展开</span>
        </div>

        <!-- 关注 -->
        <dx-btn-follow class="px-2.2 follow" :key="userInfo?.uid" :attention="userInfo?.is_followed ? 1 : 0" :uid="userInfo?.uid">
          <template #default="{ text, follow }">
            <dx-button class="gz_btn w-full" round>
              {{ text }}
            </dx-button>
          </template>
        </dx-btn-follow>
      </div>
    </template>

    <template #tabs>
      <dx-tabs
        v-model:active="activeTab"
        theme="line"
        center
        static
        @change="onTabchange"
      >
        <van-tab title="购买" />
        <van-tab title="收藏" />
        <van-tab title="视频" />
        <van-tab title="剧集" />
        <van-tab title="帖子" />
      </dx-tabs>
    </template>

    <template #middle>
      <van-search 
        class="user-search" 
        background="transparent" 
        shape="round" 
        placeholder="输入您想搜索的关键词"
        @click="search"
      >
        <template #left-icon/>
        <template #right-icon>
          <img class="w-[10.6px]" src="~/assets/images/search.png">
        </template>
      </van-search>
    </template>

    <template #list>
      <!-- 购买 -->
      <div v-show="activeTab === 0" class="dx-grid-2">
        <video-item
          v-for="(item,) in buys"
          :key="item.id"
          :type="0"
          show-top
          :item="item"
        />
      </div>
      <!-- 收藏 -->
      <div v-show="activeTab === 1" class="dx-grid-2">
        <video-item
          v-for="(item,) in collects"
          :key="item.id"
          :type="0"
          show-top
          :item="item"
        />
      </div>
      <!-- 视频 -->
      <div v-show="activeTab === 2" class="dx-grid-2">
        <feature-item 
          v-for="(item,) in videos"
          :data="item" 
          type="showFollow" 
          :show-info="false" 
          class="block mb-3.5"
        />
      </div>

      <!-- 剧集 -->
      <div v-show="activeTab === 3" class="dx-grid-2">
        <episodes-item 
          v-for="(item, index) in episodes"
          :key="item.id"
          :item="item"
          class="!w-[auto]"
        >
          <template #playCount>{{ $Utils.formatNumber(item.play_count) }}次播放 </template>
        </episodes-item>
      </div>

      <!-- 帖子 -->
      <div v-show="activeTab === 4" class="dx-grid-1">
         <posts-item
          v-for="(item, index) in posts"
          :key="item.id"
          :item
          show-title
        />
      </div>
    </template>
  </dx-list-view>
</template>

<style lang="postcss" scoped>
.dx-tabs {
  :deep(.van-tab__text) {
    font-size: 14px;
  }
}

.user_info_box {
  padding: 15px 16px 0;
  display: flex;
  flex-direction: row;
  align-items: center;

  .thumb {
    position: relative;
  }

  .user_thumb {
    width: 60px;
    height: 60px;
    border-radius: 1.093rem;
    overflow: hidden;
    border: 2px #fff solid;
  }

  .thum_border {
    position: absolute;
    width: 100%;
    height: 100%;
    left: 0px;
    top: 0;
  }

  .user_info_right {
    flex: 1;
    margin-left: 12px;
    display: flex;
    flex-direction: column;

    .user_info {
      margin-bottom: 7.3px;
      height: 22px;

      .nickname {
        color: var(--dx-video-title-color);
        line-height: 12px;
      }

      .vip_type {
        color: #333333;
        font-size: 9px;
        padding: 1px 6px;
        border-radius: 16px;
        background-image: linear-gradient(to left, #41efff, #f48dff);
      }

      .creator {
        padding: 1px 6px;
        border-radius: 16px;
        border: solid 0.5px rgba(255, 180, 123, 0.4);
        color: #ffb47b;
        font-size: 9px;
      }
    }

    .id_item {
      line-height: 12px;
    }

    .number_info {
      width: 100%;
      display: flex;
      flex-direction: row;
      align-items: center;
      color: var(--dx-video-title-color);

      .number_item {
        line-height: 12px;
      }

      .line {
        margin: 0 12px 0 17px;
        padding-right: 5px;
        height: 12px;
        border-left: 1px solid rgba(102, 102, 102, 0.4);
      }
    }

    .gz_btn {
      height: 0.8rem;
      width: 6.65rem;
      border-radius: 50px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      font-size: 0.4rem;
      color: #ffffff;
      margin-top: 0.4rem;
    }

    .ygz_btn {
      color: #333333;
      background: #f2f2f2;
    }
  }
}

.user_tips {
  color: #eee;
}


.user-wrapper {
  .user-search {
    margin-bottom: 15px;
    padding: 0;

    :deep(.van-search__content--round) {
      background-color: rgba(255, 255, 255, 0.1);

      input {
        font-size: 12.5px;

        &::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }
      }
    }
  }

  .follow {
    :deep(.van-button) {
      background-image: linear-gradient(to bottom, #36f, #4e3af9);
      height: 34px;
    }
  }

  :deep(.list-content) {
    margin-top: 15px;
    padding: 0 16px;
    background: var(--bg-label);
    border-radius: 22px 22px 0 0;
    
    --van-tabs-line-height: 33px;

    .tabs-stricky-bar {
      padding: 7.5 0 15px;
      background: var(--bg-label);
    }

    .van-tabs__nav {
      padding: 0;

      .van-tab {
        flex: 1;
      }
    }

    .van-tabs__line {
      bottom: 0;
    }
  }
  :deep(.featured-avItem) {
    margin-bottom: 0;

    .avItem-cover {
      height: 96px !important;
    }

    .featured-avItem-title {
      margin: 0.23rem 0 0;
      -webkit-line-clamp: 1;
    }
  }
}

.dx-grid-2,
.dx-grid-1 {
  padding-left: 0;
  padding-right: 0;
} 
</style>
