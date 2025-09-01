<script setup lang="ts">
import type { CollectItem, PostItem, UserInfo, VideoItem } from '~/types'
// import { vSwipe } from '@utils/directives/v-swipe'

const __ = useNuxtApp()
const route = useRoute()

const { setNavbarTitle } = useNavbarTitle()
// useGtvFetch
const {
  data: userInfo,
  loading,
  execute: getUserInfo,
} = useMyFetch<UserInfo>({
  api: '/api/user/getOtherCenterPage',
  success() {
    nextTick(() => {
      setNavbarTitle(userInfo.value?.nickname)
    })
  },
})

const {
  listData: shorts,
  loading: shortsLoading,
  isEmpty: shortsEmpty,
  isEnd: shortsEnd,
  execute: shortsMore,
  result: shortsResult,
  reset: restShorts,
  refresh: refreshShorts,
} = useFetchList<VideoItem>({
  api: 'api/Creator/small',
})

const {
  listData: videos,
  loading: videoLoading,
  isEmpty: videoEmpty,
  isEnd: videoEnd,
  execute: videoMore,
  result: videosResult,
  reset: restVideos,
  refresh: refreshVideos,
} = useFetchList<VideoItem>({
  api: 'api/Creator/featured',
  params: {
  },
})

const {
  listData: posts,
  loading: postLoading,
  isEmpty: postEmpty,
  isEnd: postEnd,
  execute: postMore,
  reset: restPosts,
  refresh: refreshPosts,
} = useFetchList<PostItem>({
  api: 'api/community/peer_center_post',
  params: {
  },
})

const {
  listData: collects,
  loading: collectLoading,
  isEmpty: collectEmpty,
  execute: collectMore,
  reset: restCollects,
  refresh: refreshCollects,
} = useFetchList<CollectItem>({
  api: 'api/compilation/her',
  params: {
  },
})

const {
  listData: clubs,
  loading: clubLoading,
  isEmpty: clubEmpty,
  isEnd: clubEnd,
  execute: clubMore,
  reset: restClubs,
  refresh: refreshClubs,
} = useFetchList<VideoItem>({
  api: 'api/club/clubVideos',
  params: {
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
  restPosts()
  restShorts()
  restCollects()
  restClubs()
  restVideos()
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

const { key, activeTab } = useKeepAlive({
  getKey: () => route.query.uuid,

  reset,

  deactivated: () => {
    return key.value !== route.query.uuid
  },

  active: () => {
    getUserInfo({
      uuid: route.query.uuid,
    })
    refreshVideos({
      uuid: route.query.uuid,
    })
  },

  effect() {
    setNavbarTitle(userInfo.value?.nickname)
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
        loading: videoLoading.value,
        isEmpty: videoEmpty.value,
        isEnd: videoEnd.value,
        execute: () => videoMore({
          uuid: route.query.uuid,
          lastId: videosResult.value?.data?.lastId ?? 0,
        }),
        result: videosResult,
        reset: restVideos,
        refresh: () => refreshVideos({
          uuid: route.query.uuid,
        }),
      }
    case 1:
      return {
        loading: shortsLoading.value,
        isEmpty: shortsEmpty.value,
        isEnd: shortsEnd.value,
        execute: () => shortsMore({
          uuid: route.query.uuid,
          lastId: shortsResult.value?.data?.lastId ?? 0,
        }),
        result: shortsResult,
        reset: restShorts,
        refresh: () => refreshShorts({
          uuid: route.query.uuid,
        }),
      }
    case 2:

      return {
        loading: postLoading.value,
        isEmpty: postEmpty.value,
        isEnd: postEnd.value,
        execute: () => postMore({ aff: userInfo.value.aff }),
        reset: restPosts,
        refresh: () => refreshPosts({ aff: userInfo.value.aff }),
      }

    case 3:
      return {
        loading: collectLoading.value,
        isEmpty: collectEmpty.value,
        isEnd: true,
        execute: () => collectMore({ uuid: route.query.uuid }),
        reset: restCollects,
        refresh: () => refreshCollects({ uuid: route.query.uuid }),
      }

    case 4:
      return {
        loading: clubLoading.value,
        isEmpty: clubEmpty.value,
        isEnd: clubEnd.value,
        execute: () => clubMore({ uuid: route.query.uuid }),
        reset: restClubs,
        refresh: () => refreshClubs({ uuid: route.query.uuid }),
      }
    default:
      break
  }

  return {
    loading: videoLoading.value,
    isEmpty: videoEmpty.value,
    isEnd: videoEnd.value,
    execute: () => videoMore({
      uuid: route.query.uuid,
      lastId: videosResult.value?.data?.lastId ?? 0,
    }),
    result: videosResult,
    reset: restVideos,
    refresh: () => refreshVideos({
      uuid: route.query.uuid,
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
        <div class="user_info_box mb-1">
          <div class="thumb">
            <div class="user_thumb">
              <dx-vip-icon class="thum_border" :value="userInfo.vip_level" />
              <dx-image :src="userInfo?.thumb" />
            </div>
          </div>
          <div class="user_info_right">
            <div class="number_info">
              <dx-link :to="`/user/fans?uuid=${userInfo?.uuid}`" class="number_item">
                <div class="number">
                  {{ $Utils.formatNumber(userInfo.followed_count) }}
                </div>
                <div class="title">
                  粉丝
                </div>
              </dx-link>
              <dx-link :to="`/user/follow?uuid=${userInfo?.uuid}`" class="number_item">
                <div class="number">
                  {{ $Utils.formatNumber(userInfo.fans_count) }}
                </div>
                <div class="title">
                  关注
                </div>
              </dx-link>
              <div class="number_item">
                <div class="number">
                  {{ $Utils.formatNumber(userInfo.videos_count) }}
                </div>
                <div class="title">
                  视频
                </div>
              </div>
            </div>

            <dx-btn-follow :key="userInfo?.uuid" :attention="userInfo?.is_followed ? 1 : 0" :uid="userInfo?.uuid">
              <template #default="{ text, follow }">
                <dx-button class="gz_btn !h-4">
                  {{ text }}
                </dx-button>
              </template>
            </dx-btn-follow>
          </div>
        </div>

        <div
          v-if="userInfo.clubInfo && !Array.isArray(userInfo.clubInfo)"
          class="fans_tuan_box mx-1 mb-1 overflow-hidden bg-[#404040] px-1 py-1"
        >
          <div class="flex_row">
            <div v-if="userInfo.clubInfo?.items.length > 0" class="avatar_box flex items-center">
              <template v-for="(item, index) in userInfo.clubInfo.items" :key="index">
                <div class="fans_avatar">
                  <dx-image :src="item" />
                </div>
              </template>
            </div>
            <div class="fans_text">
              {{ userInfo.clubInfo?.text }}
            </div>
          </div>
          <div v-link="`/user/fan-group?id=${userInfo.clubInfo?.id}`" class="add_fans" o>
            {{ userInfo.clubInfo?.hasJoin ? '立即续费' : '立即加入' }}
          </div>
        </div>
        <div v-if="userInfo.taggroup_name" class="mx-1 mb-1.5 text-sm text-base4">
          汤头条官方
          <span class="text-xl">·</span>
          优质{{ userInfo.taggroup_name }}创作者
        </div>
        <div v-if="userInfo.creator_desc" class="rz_text">
          <div>
            <img src="~/assets/images/user/creter_tag.png" class="!w-3 mr-1">
          </div>
          <div style="flex: 1; line-height: 1.5" v-html="userInfo.creator_desc?.replaceAll?.('\n', '<br/>')" />
        </div>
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
        <van-tab title="视频" />
        <van-tab title="短视频" />
        <van-tab title="圈子" />
        <van-tab title="合集" />
        <van-tab v-if="(userInfo.clubInfo && !Array.isArray(userInfo.clubInfo)) || false" title="粉丝团专属" />
      </dx-tabs>
    </template>

    <template #list>
      <div v-show="activeTab === 0" class="dx-grid-1">
        <video-item
          v-for="(item,) in videos"
          :key="item.id"
          :type="0"
          show-top
          :item="item"
        />
      </div>
      <div v-show="activeTab === 1" class="dx-grid-2">
        <video-tiktok-item
          v-for="(item, index) in shorts"
          :key="item.id"
          :index="index"
          :list="shorts"
          :item
          show-title
        />
      </div>

      <div v-show="activeTab === 2" class="dx-grid-1">
        <post-item
          v-for="(item, index) in posts"
          :key="item.id"
          :item
          show-title
        />
      </div>

      <div v-show="activeTab === 3" class="dx-grid-1">
        <collect-cover
          v-for="(item, index) in collects"
          :key="item.id"
          :item
        />
      </div>

      <div v-show="activeTab === 4" class="dx-grid-1">
        <video-item
          v-for="(item, index) in clubs"
          :key="item.id"
          :type="0"
          :mv-type="item.mv_type === 1 ? 4 : 1"
          :list="clubs.filter(_item => _item.mv_type === 1)"
          :item="item"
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

.rz_text {
  display: flex;
  color: #333333;
  flex-direction: row;
  align-items: flex-start;
  padding: 0 0.32rem;
  font-size: 0.346rem;
  margin-bottom: 0.48rem;
}

.fans_tuan_box {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border-radius: 50px;
  .avatar_box {
    position: relative;
    height: 0.453rem;
    margin-right: 0.23rem;

    .fans_avatar {
      width: 18px;
      height: 18px;
      flex-shrink: 0;
      border-radius: 0.2265rem;
      overflow: hidden;
      border: 1px solid red;
      &:not(:first-child) {
        margin-left: -10px;
      }
    }
  }

  .fans_text {
    font-size: 14px;

    span {
      font-size: 0.426rem;
      color: #fc5b17;
    }
  }

  .add_fans {
    height: 0.693rem;
    width: 2.1rem;
    border-radius: 0.3465rem;
    display: flex;
    color: var(--dx-primary-color);
    flex-direction: row;
    justify-content: center;
    align-items: center;
    font-size: 0.346rem;
    background-color: #72422e;
  }
}

.user_info_box {
  padding: 8px 12px;
  display: flex;
  flex-direction: row;
  align-items: center;

  .thumb {
    position: relative;
  }

  .user_thumb {
    width: 2rem;
    height: 2rem;
    border-radius: 1.093rem;
    overflow: hidden;
    border: 0.133rem #404040 solid;
  }

  .thum_border {
    position: absolute;
    width: 92px;
    height: 92px;
    left: 0px;
    top: -10px;
  }

  .user_info_right {
    flex: 1;
    margin-left: 0.533rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    .number_info {
      width: 100%;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;

      .number_item {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        .number {
          font-size: 16px;
          font-weight: bold;
        }

        .title {
          color: var(--dx-base3-color);
          font-size: 13px;
          margin-top: 4px;
        }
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

.rz_text {
  display: flex;
  color: #fff;
  flex-direction: row;
  align-items: flex-start;
  padding: 0 0.32rem;
  font-size: 12px;
  margin-bottom: 12px;
}

.user-tabs {
  :deep(.van-tabs__wrap) {
    position: sticky;
    top: 0;
    background-color: var(--dx-container-color);
    z-index: 111;
  }
}
</style>
