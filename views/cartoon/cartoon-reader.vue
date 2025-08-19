<script setup lang="ts">
import type { CartoonChapter, CartoonData } from '~/types'
import { useDebounceFn } from '@vueuse/core'

interface Item {
  img_url: string
}

const __ = useNuxtApp()
const scrollerRef = useTemplateRef('scrollerRef')
const hide = ref(false)
const showDirectory = ref(false)
const comicsList = shallowRef<Item[]>([])

const isEmpty = ref(false)
const router = useRouter()
const route = useRoute()
const readApi = __.$Api.createApi({
  url: 'api/book/read',
})

const { data, loading, execute } = useMyFetch<CartoonData>({
  api: 'api/book/detail',
})

const {
  listData: dirs,
  reset: _refresh,
  refresh: getDirs,
} = useFetchList<CartoonChapter>({
  api: 'api/book/list_episode',
  params: {
    sort: 'asc',
  },
})

async function onRead(id: any, episode: any) {
  const params = {
    id,
    episode,
  }
  try {
    loading.value = true
    const { data } = await readApi(params) as any
    comicsList.value = [...data.read]

    const _isEmpty = data.read?.length === 0
    isEmpty.value = _isEmpty
    if (_isEmpty) {
      __.$Toast('该漫画无法查看，没有漫画数据或需要权限')
    }

    await nextTick()

    scrollerRef.value?.scrollTo?.(0)
  }
  catch (error) {
    return Promise.reject(error)
  }
  finally {
    loading.value = false
  }
}

function toggleHide() {
  hide.value = !hide.value
}
const refresh = useRefresh()
function read_novel(chapter: CartoonChapter) {
  if (chapter.is_pay === 1) {
    router.replace(`/cartoon/reader?id=${route.query.id}&sid=${chapter.episode}&title=${chapter.episode_title}`)
  }
  else {
    __.$Emitter.emit('pay', {
      api: CARTOON_BUY,
      params: {
        id: chapter.pid,
        episode: chapter.episode,
      },
      onPay: (e: any) => {
        refresh.set('cartoon-detail')
        router.replace(`/cartoon/reader?id=${route.query.id}&sid=${chapter.episode}&title=${chapter.episode_title}`)
      },
      coins: chapter.view_money,
      type: 'mh',
      title: '购买漫画',
      _type: chapter.is_free,
    })
  }
}

function onSelect(chapter: CartoonChapter) {
  const { episode, episode_title } = chapter

  if (chapter.is_pay === 1) {
    read_novel(chapter)
  }
  else {
    const { id } = route.query
    __.$Emitter.emit('pay', {
      api: CARTOON_BUY,
      params: {
        id,
        episode,
      },
      onPay: (_e: any) => {
        router.replace(`/cartoon/reader?id=${route.query.id}&sid=${episode}&title=${episode_title}`)
      },
      coins: data.value.detail.view_money,
      type: 'mh',
      title: '购买漫画章节',
      _type: chapter.is_free,

    })
  }
}
async function handlePrev() {
  const current_index = dirs.value.findIndex(_chapter => _chapter.episode === Number(route.query.sid))

  if (current_index === 0) {
    return __.$Toast('已经是第一章了～')
  }
  const current_chapter = dirs.value[current_index - 1]

  read_novel(current_chapter)
}
async function handleNext() {
  const current_index = dirs.value.findIndex(_chapter => _chapter.episode === Number(route.query.sid))
  if (current_index === dirs.value.length - 1) {
    return __.$Toast('已经是最后一章了～')
  }
  const current_chapter = dirs.value[current_index + 1]

  read_novel(current_chapter)
}

function _fetch(id: any, sid: any) {
  execute({ id })
  onRead(id, sid)
  getDirs({ id })
}

onBeforeRouteUpdate(async (to) => {
  await nextTick()
  showDirectory.value = false
  const { id, sid } = to.query
  _fetch(id, sid)
})

const { key } = useKeepAlive({
  reset() {
    hide.value = false
  },

  getKey: () => route.query.id,

  deactivated: () => {
    return key.value !== route.query.id
  },

  active: () => {
    const { id, sid } = route.query
    _fetch(id, sid)
  },

})

const onTouchMove = useDebounceFn(() => {
  if (!hide.value) {
    hide.value = true
  }
}, 50)

const sort = ref(1)
function sort_directory() {
  sort.value *= -1
  dirs.value.sort((a, b) => {
    if (sort.value === 1) {
      return a.episode - b.episode
    }

    return b.episode - a.episode
  })

  dirs.value = [...dirs.value]
}
provide('sort_directory', {
  sort,
  sort_directory,
})
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <div class="header" :class="[hide ? 'active' : '']">
      <div class="left" @click="$router.back">
        <van-icon name="arrow-left" />
      </div>
      <div class="title truncate">
        {{ route.query.title ?? '漫画阅读' }}
      </div>
    </div>

    <div class="scroll-container" @touchmove="onTouchMove" @click="toggleHide">
      <dx-loading v-show="loading" />

      <dx-list ref="scrollerRef" :is-empty="isEmpty" empty-tip="该漫画无法查看，没有漫画数据或需要权限">
        <dx-image
          v-for="(item,) in comicsList"
          :key="item.img_url"
          :src="item.img_url"
          loading-height="8rem"
        />
      </dx-list>
    </div>
    <div class="comisc-swiper" :class="[hide ? 'active' : '']">
      <div class="reader-bottom">
        <div class="flex-1 flex-col-center" @click="showDirectory = true">
          <div class="w-3 mb-0.5">
            <img src="~/assets/image-icons/directory.png">
          </div>
          <div class="text">
            目录
          </div>
        </div>
        <div class="flex-1 flex-col-center" @click="handlePrev">
          <dx-btn-like
            :id="route.query?.id"
            class="flex-center"
            :use-toast="false"
            :size="0.62"
            :like="data.detail?.is_favorite === 1"
            api="api/comic/favorite"
            icon="star-o"
            active-icon="star"
          >
            <template #default="{ isLike }">
              <span class="mt-0.5">{{ isLike ? '已收藏' : '收藏' }}</span>
            </template>
          </dx-btn-like>
        </div>
        <dx-link class="flex-1 flex-col-center" to="/share/index">
          <div class="w-3 mb-0.5">
            <img src="~/assets/image-icons/share.png">
          </div>
          分享
        </dx-link>
      </div>
    </div>

    <transition name="van-slide-left">
      <div v-show="!hide" class="prev action-item px-2 py-1.5 rounded-l-full absolute left-1 top-1/2 -translate-50" @click="handlePrev">
        上一话
      </div>
    </transition>

    <transition name="van-slide-right">
      <div v-show="!hide" class="next action-item px-2 py-1.5 rounded-r-full absolute right-1 top-1/2 -translate-50" @click="handleNext">
        下一话
      </div>
    </transition>
    <van-popup
      v-model:show="showDirectory"
      position="right"
      :lock-scroll="false"
      :style="{ width: '70%', height: '100%' }"
      teleport="body"
      class="safe-top-popup"
      safe-area-inset-bottom
    >
      <div class="directory-container">
        <div class="directory-header">
          <div class="text-2xl text-white truncate">
            {{ data.detail?.title }}
          </div>
          <div class="close" @click="showDirectory = false">
            <!-- <img src="~/assets/image/comics/close.png" /> -->
          </div>
        </div>
        <div class="scroll-container">
          <dx-list>
            <div class="pb-2">
              <cartoon-directory
                :data="data.detail"
                :episodes="dirs"
                @read="onSelect"
              />
            </div>
          </dx-list>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<style lang="postcss" scoped>
.directory-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.reader-content {
  flex: 1;
}

.action-item {
  background-color: var(--dx-opacity-bg);
  writing-mode: vertical-rl;
  font-size: 11px;
}
.header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9;
  width: 100%;
  height: 1.5rem;
  font-size: 0.45rem;
  font-weight: 500;
  color: white;
  display: flex;
  align-items: center;
  overflow: hidden;
  background-color: var(--dx-opacity-bg);
  transform: translateY(0px);
  transition: all 0.4s cubic-bezier(0.25, 0.1, 0.25, 1) 0s;
  &.active {
    transform: translateY(-1.5rem);
  }
  .left {
    width: 1rem;
    height: 1rem;
    margin: 12px 0 0 12px;
  }
  .title {
    color: white;
    flex: 1;
    max-width: 300px;
  }
  .right {
    min-width: 1.5rem;
  }
}
.comisc-swiper {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 9;
  transform: translateY(0);
  transition: all 0.4s cubic-bezier(0.25, 0.1, 0.25, 1) 0s;
  &.active {
    transform: translateY(3rem);
  }
}
.reader-bottom {
  width: 100%;
  color: white;
  background-color: var(--dx-opacity-bg);
  font-size: 0.35rem;
  font-weight: 500;
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 16px 0.4rem;

}

.directory-header {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  font-size: 0.4rem;
  padding: 0.4rem 8px;
}
</style>
