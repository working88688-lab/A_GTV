<script setup lang="ts">
import type { CartoonChapter, CartoonData } from '~/types'
import { useDebounceFn } from '@vueuse/core'
import {useReaderScroll} from './useScrollHooks'

interface Item {
  img_url_full: string
}

const __ = useNuxtApp()
const scrollerRef = useTemplateRef('scrollerRef')
const userStore = useUserStore()
const { u: user } = storeToRefs(userStore)
const hide = ref(false)
const showDirectory = ref(false)
const comicsList = shallowRef<Item[]>([])

const showSet = ref(false)
const isEmpty = ref(false)
const router = useRouter()
const route = useRoute()
const readApi = __.$Api.createApi({
  url: '/api/manhua/read',
})

const { data, loading, execute } = useMyFetch<CartoonData>({
  api: '/api/manhua/detail',
  success() {
    data.value.series.forEach(item => {
      item.local_free = isFreeFn(item.episode)
    })
    const { id, is_free, thumb_full, title } = data.value
    useDb('comics', {
      id,
      is_free,
      thumb:thumb_full,
      title,
    })
  },
})

const { startAutoRead, stopAutoRead, isRunning } = useReaderScroll({
  container: scrollerRef,
  onBottom: () => {
    //自动下一话
    handleNext()
  }
})

// 5-10话前1话免费大于10话前两话免费 
function isFreeFn(episode:number) {
  const seriesList = data.value?.series
  const isPays = data.value?.is_pay

  // 如果已经付费，直接免费处理
  if (isPays !== 0) {
    return true
  }

  const episodeThreshold =
    seriesList.length >= 5 &&  seriesList.length < 10? 1 :
      seriesList.length > 10 ? 2 :
        0
  if (episode > episodeThreshold) {
    return false
  }
  // 默认免费处理
  return true
}

async function onRead(id: any, s_id: any) {
  const params = {
    id,
    s_id
  }
  try {
    loading.value = true
    const { data } = await readApi(params) as any
    comicsList.value = [...data.data]
    const _isEmpty = data.data?.length === 0
    isEmpty.value = _isEmpty
    if (_isEmpty) {
      __.$Toast('该漫画无法查看，没有漫画数据或需要权限')
    }

    await nextTick()
    startAutoRead(true)
    setTimeout(() => {
      toggleHide()
    }, 1800)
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
  if(hide.value) {
    startAutoRead()
  } else {
    stopAutoRead()
  }
}
const refresh = useRefresh()
function read_novel(chapter: CartoonChapter) {
  const url = `/cartoon/reader?id=${route.query.id}&sid=${chapter.episode}&title=第${chapter.episode}话`
  if (data.value.is_pay === 1 || chapter.local_free || user.value.is_vip === 1) {
    router.replace(url)
  } else {
    __.$Emitter.emit('pay', {
      api: '/api/manhua/buy',
      params: {
        id: route.query.id,
      },
      onPay: (e: any) => {
        refresh.set('cartoon-detail')
        router.replace(url)
      },
      coins: data.value.coins,
      type: 'mh',
      title: '购买整部漫画',
      _type: data.value.coins > 0 ? 2 : 1,
    })
  }
}

async function handlePrev() {
  const current_index = data.value.series.findIndex(_chapter => _chapter.episode === Number(route.query.sid))

  if (current_index === 0) {
    return __.$Toast('已经是第一话了～')
  }
  const current_chapter = data.value.series[current_index - 1]

  read_novel(current_chapter)
}
async function handleNext() {
  const current_index = data.value.series.findIndex(_chapter => _chapter.episode === Number(route.query.sid))
  if (current_index === data.value.series.length - 1) {
    return __.$Toast('已经是最后一话了～')
  }
  const current_chapter = data.value.series[current_index + 1]

  read_novel(current_chapter)
}

function _fetch(id: any, sid: any) {
  execute({ id })
  onRead(id, sid)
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
          :key="item.img_url_full"
          :src="item.img_url_full"
          loading-height="8rem"
        />
      </dx-list>
    </div>
    <div class="comisc-swiper" :class="[hide ? 'active' : '']">
      <div class="reader-bottom">
        <div class="flex-1 flex-col-center" @click="showDirectory = true">
          <img class="w-3 mb-0.5" src="~/assets/images/resource/cartoon/ic-ml.png" alt="目录" />
          <div class="text">
            目录
          </div>
        </div>
        <div class="flex-1 flex-col-center" @click="handlePrev">
          <img class="w-3 mb-0.5" src="~/assets/images/resource/cartoon/ic-syh.png" alt="上一话" />
          <div class="text">
            上一话
          </div>
        </div>
        <div class="flex-1 flex-col-center" @click="handleNext">
          <img class="w-3 mb-0.5" src="~/assets/images/resource/cartoon/ic-xyh.png" alt="下一话" />
          <div class="text">
            下一话
          </div>
        </div>
        <div class="flex-1 flex-col-center" @click="showSet = true">
          <img class="w-3 mb-0.5" src="~/assets/images/resource/cartoon/ic-sz.png" alt="设置" />
          <div class="text">
            设置
          </div>
        </div>
      </div>
    </div>
    <reader-set v-model:show="showSet" />
    <cartoon-directory
      v-if="showDirectory"
      defaultShowPopup
      :data="data"
      :episodes="data.series"
      @read="read_novel"
      @closePopup="showDirectory = false"
    />
  </div>
</template>

<style lang="postcss" scoped>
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
