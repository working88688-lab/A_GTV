<script setup lang="ts">
import type { Novel, NovelChapter } from '~/types'
import { useDebounceFn, useStorage } from '@vueuse/core'

const __ = useNuxtApp()
const scrollerRef = useTemplateRef('scrollerRef')
const hide = ref(false)
const showDirectory = ref(false)
const route = useRoute()
const router = useRouter()

const { cryptoText, isDecrypting } = useTextCrypto()
const textContent = ref('')
const { loading, execute, data } = useMyFetch<NovelChapter>({
  api: 'api/novel/chapterDetail',
  async success() {
    if (data.value.txt) {
      textContent.value = await cryptoText(data.value.txt)
    }
    else {
      isDecrypting.value = false
    }
    // novelDb.transaction('rw', novelDb.records, async () => {
    //   try {
    //     const novel_id = Number(route.query.id)
    //     const plainObject = toRaw(data.value.list)

    //     const record = await novelDb.records
    //       .where({
    //         novel_id,
    //         _userID: __.$Store.user.u.uuid,
    //       })
    //       .first()
    //     if (record) {
    //       if (record._scroll_top) {
    //         nextTick(() => {
    //           scrollerRef.value?.scrollTo(record._scroll_top || 0)
    //         })
    //       }
    //     }
    //     await novelDb.records
    //       .where({
    //         novel_id,
    //         _userID: __.$Store.user.u.uuid,
    //       })
    //       .delete()

    //     novelDb.records.add({
    //       ...plainObject,
    //       _userID: __.$Store.user.u.uuid,
    //     })
    //   }
    //   catch (error) {
    //     console.log('error: ', error)
    //   }
    // })
  },
  axiosConfig: {
    throwError: false,
  },
})

const { data: novel, execute: fetch_novel } = useMyFetch<{ detail: Novel }>({
  api: 'api/novel/detail',
  success() {
    nextTick(() => {
      scrollerRef.value?.scrollTo(0)
    })
    const { first_chapter, last_chapter, ...rest } = novel.value.detail
    useDb('novels', toRaw(rest))
  },
})

const {
  listData: dirs,
  refresh: geDirs,
  reset: _refresh,
} = useFetchList<NovelChapter>({
  api: 'api/novel/chaptersList',
  usePageSize: false,
})

function toggleHide() {
  hide.value = !hide.value
}

const onTouchMove = useDebounceFn(() => {
  if (!hide.value) {
    hide.value = true
  }
}, 50)
const refresh = useRefresh()
function read_novel(chapter: NovelChapter) {
  if (chapter.is_pay === 1) {
    router.replace(`/novel/reader?id=${route.query.id}&chapter_id=${chapter.id}&title=${chapter.name}`)
  }
  else {
    __.$Emitter.emit('pay', {
      api: NOVEL_BUY_CHAPTER,
      params: {
        id: route.query.id,
        chapter_id: chapter.id,
      },
      onPay: (e: any) => {
        refresh.set('novel-detail')
        router.replace(`/novel/reader?id=${route.query.id}&chapter_id=${chapter.id}&title=${chapter.name}`)
      },
      coins: chapter.coins,
      type: 'novel',
      title: '购买小说',
      _type: chapter.type,
    })
  }
}
async function handlePrev() {
  const current_index = dirs.value.findIndex(_chapter => _chapter.id === Number(route.query.chapter_id))

  if (current_index === 0) {
    return __.$Toast('已经是第一章了～')
  }
  const current_chapter = dirs.value[current_index - 1]

  read_novel(current_chapter)
}
async function handleNext() {
  const current_index = dirs.value.findIndex(_chapter => _chapter.id === Number(route.query.chapter_id))
  if (current_index === dirs.value.length - 1) {
    return __.$Toast('已经是最后一章了～')
  }
  const current_chapter = dirs.value[current_index + 1]

  read_novel(current_chapter)
}

const { pageTitle } = useNavbarTitle()

function _fetch(novel_id: any, chapter_id: any) {
  execute({ chapter_id, novel_id })
  fetch_novel({ id: novel_id })
  geDirs({ id: novel_id })
}
onBeforeRouteUpdate(async (to) => {
  isDecrypting.value = true
  await nextTick()
  showDirectory.value = false
  const { id: novel_id, chapter_id } = to.query
  _fetch(novel_id, chapter_id)
})
const show_setting = ref(false)
const { key } = useKeepAlive({
  reset() {
    hide.value = false
    textContent.value = ''
    isDecrypting.value = true
    show_setting.value = false
  },
  getKey: () => route.query.id,

  deactivated: () => {
    return key.value !== route.query.id
  },

  active: () => {
    const { id: novel_id, chapter_id } = route.query
    _fetch(novel_id, chapter_id)
  },
})

const MAX_FONT_SIZE = 24
const MIN_FONT_SIZE = 12
const THEMES = [
  {
    color: '#333',
    backgroundColor: '#fff',
  },
  {
    color: '#333',
    backgroundColor: '#f6ead2',
  },
  {
    color: '#333',
    backgroundColor: '#e8eff3',
  },
  {
    color: '#333',
    backgroundColor: '#eaf0e7',
  },
  {
    color: '#333',
    backgroundColor: '#f5e4e4',
  },
  {
    color: '#fff',
    backgroundColor: '#000',
    border: '1px solid #fff',
  },
]

const theme = useStorage(NOVEL_SETTING, {
  fontSize: 16,
  color: '#fff',
  backgroundColor: '#000',
})

function change_font_size(_d: number) {
  let value = 0
  const future_value = theme.value.fontSize + _d
  if (_d > 0) {
    value = Math.min(MAX_FONT_SIZE, future_value)
  }
  else {
    value = Math.max(MIN_FONT_SIZE, future_value)
  }
  theme.value.fontSize = value
}

function change_bg(bg: string, c: string) {
  theme.value.backgroundColor = bg
  theme.value.color = c
}

const theme_style = computed(() => {
  return {
    fontSize: `${theme.value.fontSize}px`,
    backgroundColor: theme.value.backgroundColor,
    color: theme.value.color,
  }
})

onBeforeRouteLeave(() => {
  scrollerRef.value?.scrollTo(0)
})
const directoryRef = useTemplateRef('directory')
function onPay() {
  directoryRef.value?.refresh()
}
function onLoadTheme() {
  const blues = localStorage.getItem(NOVEL_SETTING)
  if (!blues) {
    localStorage.setItem(NOVEL_SETTING, JSON.stringify(theme.value))
  }
  else {
    const newObject = JSON.parse(blues)
    if ('color' in newObject) {
      theme.value = {
        ...newObject,
      }
    }
  }
}
onBeforeMount(onLoadTheme)
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <div
      class="scroll-container"
      :style="theme_style"
      @touchmove="onTouchMove"
      @click="toggleHide"
    >
      <div v-if="isDecrypting" class="absolute left-0 top-0 w-full h-full flex-center">
        <dx-spin />
      </div>
      <dx-list
        v-else
        ref="scrollerRef"
        :is-empty="!textContent"
        :is-ready="!loading"
        empty-tip="该小说无法查看，没有小说数据或需要权限"
      >
        <article v-show="textContent" class="whitespace-pre-line p-2" v-html="textContent" />
      </dx-list>
    </div>
    <div class="comisc-swiper" :class="[hide ? 'active' : '']">
      <transition name="van-slide-left">
        <div v-show="show_setting" class="setting p-1">
          <div class="my-1">
            字号
          </div>
          <div class="flex items-center">
            <div class="flex-center h-3 w-3 flex-shrink-0 rounded-full bg-primary" @click="change_font_size(-1)">
              A-
            </div>
            <van-slider
              v-model="theme.fontSize"
              class="mx-1.5"
              :max="MAX_FONT_SIZE"
              :min="MIN_FONT_SIZE"
            />
            <div class="flex-center h-3 w-3 flex-shrink-0 rounded-full bg-primary" @click="change_font_size(1)">
              A+
            </div>
          </div>
          <div class="my-1">
            背景
          </div>
          <div class="flex flex-wrap">
            <div
              v-for="(item, index) in THEMES"
              :key="index"
              :style="item"
              class="flex-center mr-2 h-4 w-4 flex-shrink-0 rounded-full"
              @click="change_bg(item.backgroundColor, item.color)"
            >
              <van-icon
                v-show="item.backgroundColor === theme.backgroundColor"
                class="text-primary"
                name="success"
                size="0.6rem"
              />
            </div>
          </div>
        </div>
      </transition>
      <div class="reader-bottom py-2 font-medium text-white">
        <div class="van-hairline--bottom mb-2 flex justify-between px-3 pb-2">
          <div class="flex items-center" @click="handlePrev">
            <van-icon name="arrow-left" />
            <div class="text">
              上一章
            </div>
          </div>
          <div class="flex items-center" @click="handleNext">
            <div class="text">
              下一章
            </div>
            <van-icon name="arrow" />
          </div>
        </div>
        <div class="flex justify-between px-3 text-sm">
          <div class="flex-col-center" @click="showDirectory = true">
            <van-icon name="bars" class="mb-0.5" size="0.6rem" />

            <div class="text">
              目录
            </div>
          </div>

          <div class="flex-col-center w-[36px] whitespace-nowrap">
            <dx-btn-like
              :id="novel.detail?.id"
              :use-toast="false"
              :size="0.5"
              :like="novel.detail?.is_favorite === 1"
              api="api/novel/favorite"
              icon="star-o"
              active-icon="star"
            >
              <template #default="{ isLike }">
                <span class="mt-0.5">{{ isLike ? '已收藏' : '收藏' }}</span>
              </template>
            </dx-btn-like>
          </div>
          <dx-link class="flex-col-center" to="/share/index">
            <nuxt-icon name="share2" class="mb-0.5 text-4xl" />
            分享
          </dx-link>

          <div class="flex-col-center" @click="show_setting = !show_setting">
            <van-icon name="setting" class="mb-0.5" size="0.6rem" />
            设置
          </div>
        </div>
      </div>
    </div>
    <dx-directory
      ref="directory"
      v-model:show="showDirectory"
      :params="{ id: route.query.id }"
      api="api/novel/chaptersList"
      :title="pageTitle"
    >
      <template #chapter="{ item }">
        <novel-chapter-item
          :key="item.id"
          :class="{
            '!text-primary': item.id === Number(route.query.chapter_id),
          }"
          replace
          :item="item"
          @pay="onPay"
        />
      </template>
    </dx-directory>
  </div>
</template>

<style lang="postcss" scoped>
.container {
  --van-nav-bar-background: background-color: var(--dx-opacity-bg);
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
    transform: translateY(8rem);
  }
}
.reader-bottom {
  width: 100%;
  background-color: rgba(28, 30, 33, 0.7);
}

.setting {
  background-color: rgba(28, 30, 33, 0.7);
}
</style>
