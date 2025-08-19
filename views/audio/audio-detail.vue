<script setup lang="ts">
import type { AudioChapter, AudioItem } from '~/types'
import { timeToDuration } from '@utils/helper'
import { useWakeLock } from '@vueuse/core'

const { pageTitle } = useNavbarTitle()

const __ = useNuxtApp()

const playing = ref(false)

const music_ref = useTemplateRef<any>('music')

const route = useRoute()
const { data, loading, execute } = useMyFetch<{ detail: AudioItem }>({
  api: 'api/audio/detail',

  success() {
    const { name, author, type, id, view_count, thumbnail, chapter_count } = data.value.detail
    useDb('audios', {
      name,
      author,
      type,
      id,
      view_count,
      thumbnail,
      chapter_count,
    })
  },
})

const select_index = ref(0)

const {
  listData: chapters,

  reset: reset_chapters,
  refresh: refresh_chapters,
} = useFetchList<AudioChapter>({
  api: 'api/audio/chaptersList',
  usePageSize: false,

  success() {
    select_index.value = 0
  },
})

const select_chapter = computed(() => {
  return chapters.value[select_index.value]
})

// const show_buy_all = computed(() => {
//   return chapters.value.some(_chapter => _chapter.is_pay === 0)
// })

function onPay() {
  const id = route.query.id
  execute({
    id,
  })
  refresh_chapters({
    id,
  })
}

function on_buy_all() {
  if (data.value.detail?.is_pay === 0) {
    __.$Emitter.emit('pay', {
      api: 'api/audio/buy_book',
      params: {
        audio_id: route.query.id,
      },
      onPay,
      coins: data.value.detail?.coins,
      type: 'audio',
      title: '购买整部有声',
      _type: data.value.detail.type,
    })
  }
  else {
    __.$Toast('已购买全部章节')
  }
}

function on_buy_chapter(chapter_id: number, coins: number, payType: 0 | 1 | 2) {
  __.$Emitter.emit('pay', {
    api: 'api/audio/buy',
    params: {
      audio_id: route.query.id,
      chapter_id,
    },
    onPay,
    coins,
    type: 'audio',
    title: '购买有声',
    _type: payType,
  })
}

const is_show_all_buy = computed(() => {
  const len = chapters.value.length
  if (len <= 1) {
    return false
  }
  return (
    data.value?.detail?.type === 2
    && (!data.value?.detail?.is_pay || chapters.value?.every?.(item => item.is_pay === 1))
  )
})

const sort = ref(1)
let last_sort = 0
function on_sort(_d: number) {
  chapters.value.sort((a, b) => {
    return _d > 0 ? a.chapter - b.chapter : b.chapter - a.chapter
  })
  if (last_sort !== _d) {
    last_sort = _d

    select_index.value = chapters.value.length - 1 - select_index.value
  }
  sort.value = _d
  chapters.value = [...chapters.value]
}
function on_switch(_d: number) {
  const new_index = select_index.value + _d
  const max_index = chapters.value.length - 1
  if (_d > 0) {
    if (select_index.value === max_index) {
      return __.$Toast('已经是最后章节')
    }
    select_index.value = new_index > max_index ? 0 : Math.min(new_index, max_index)
  }
  else if (_d < 0) {
    if (select_index.value === 0) {
      return __.$Toast('已经是第一章节')
    }
    select_index.value = new_index < 0 ? max_index : Math.max(new_index, 0)
  }

  const target_chapter = chapters.value[select_index.value]

  if (target_chapter) {
    if (target_chapter.is_pay === 0) {
      return on_buy_chapter(target_chapter.id, target_chapter.coins, target_chapter.type)
    }

    music_ref.value?.proxy_player('play')
  }
}

function generate_random_arr() {
  const result = []
  const length = chapters.value.length
  if (length > 1) {
    for (let i = 0; i < length; i++) {
      if (i === select_index.value) {
        continue
      }
      result.push(i)
    }
    return result
  }

  return [0]
}

function on_random() {
  const random_arr = generate_random_arr()
  const length = random_arr.length

  const randomNumber = Math.floor(Math.random() * length)

  select_index.value = random_arr[randomNumber]

  on_switch(0)
}

function on_end() {
  // 播放当前停止
  if (select_chapter.value.is_pay === 0) {
    on_buy_chapter(select_chapter.value.id, select_chapter.value.coins, select_chapter.value.type)
  }
}

function on_select_chapter(_index: number, _chapter: AudioChapter) {
  select_index.value = _index

  on_switch(0)

  music_ref.value?.close_chapters_menu()
}

let timer: NodeJS.Timeout | null
const TIMES_ITEM = ref([
  {
    title: '不开启',
    value: -1,
  },
  {
    title: '播完当前声音',
    value: 0,
  },
  {
    title: '10分钟',
    value: 10,
  },
  {
    title: '20分钟',
    value: 20,
  },
  {
    title: '30分钟',
    value: 30,
  },
  {
    title: '40分钟',
    value: 40,
  },
  {
    title: '60分钟',
    value: 60,
  },
  {
    title: '90分钟',
    value: 90,
  },
  {
    title: '自定义',
    value: -2,
    isCustom: true,
  },
])
let time_task_start_time = 0
const timeout = ref(-1)
const { value: show_time_task, open: open_time_task, close: close_time_task } = useBoolean()
const { isActive, request, release } = useWakeLock()
const { value: show_custom_time, open: open_custom_time, close: close_custom_time } = useBoolean()

const custom_time_value = ref()

function on_set_custom_time() {
  if (!custom_time_value.value) {
    return __.$Toast('请输入关闭时间')
  }

  timeout.value = custom_time_value.value
  TIMES_ITEM.value = TIMES_ITEM.value.map((item) => {
    return item.isCustom
      ? {
          ...item,
          value: custom_time_value.value,
        }
      : item
  })
  time_task_start_time = 0

  music_ref.value?.proxy_player('play')

  close_custom_time()
}

function on_custom_close() {
  custom_time_value.value = undefined
}

function clear_time_task() {
  time_task_start_time = 0
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
}

function start_time_task(started_time = 0) {
  clear_time_task()
  timer = setTimeout(
    () => {
      music_ref.value?.proxy_player('pause')
      release()
    },
    timeout.value * 60 * 1000 - started_time - time_task_start_time,
  )
}

watch(timeout, (new_time) => {
  // 如果开启定时，直接锁屏
  switch (new_time) {
    case 0:
    case -1:
      clear_time_task()
      // if (isActive.value) {
      //   release()
      // }
      break

    default:
      console.log('开启倒计时')

      start_time_task()
      time_task_start_time = Date.now() // 记录开始时间
      if (!isActive.value) {
        request('screen')
      }
      break
  }
})

function on_set_timeout(_item: any) {
  timeout.value = _item.value

  close_time_task()
  nextTick(() => {
    if (_item.isCustom) {
      open_custom_time()
    }
  })
}

const endStop = computed(() => {
  const _timeout = timeout.value

  return select_chapter.value?.is_pay === 0 || _timeout === 0
})

const { key } = useKeepAlive({
  reset() {
    reset_chapters()
    select_index.value = 0
    clear_time_task()
    playing.value = false
    last_sort = 0
    sort.value = 1
  },
  getKey: () => route.query.id,

  deactivated: () => {
    return key.value !== route.query.id
  },

  effect() {
    if (time_task_start_time) {
      start_time_task(Date.now())
    }
  },

  active: () => {
    const id = route.query.id

    execute({
      id,
    })
    refresh_chapters({
      id,
    })
  },
})

useDeactivated(close_time_task)

const { onTip } = useAndroid()
</script>

<template>
  <div :key="key" class="container">
    <dx-navbar class="audio-title">
      <template #title>
        <van-notice-bar class="text-center" :text="pageTitle" :scrollable="playing" />
      </template>
      <template #right>
        <dx-link class="!size-[24px]" to="/share/index">
          <img src="@assets/image-icons/share.png" alt="">
        </dx-link>
      </template>
    </dx-navbar>
    <dx-spin v-show="loading" />
    <div v-if="!loading" class="scroll-container flex flex-col">
      <div
        class="relative flex-1"
        :class="{
          'is-playing': playing,
        }"
      >
        <div class="groove">
          <img src="@assets/images/resource/audio/groove.png" alt="">
        </div>
        <div class="base">
          <img src="@assets/images/resource/audio/base.png" alt="">
        </div>
        <div class="audio-center">
          <div class="audio-center--inner" />
          <dx-image class="audio-cover absolute rounded-full" :src="data.detail?.thumbnail" />
          <div class="flex-center mt-1.5">
            <span class="text-default">作者：{{ data.detail?.author }}</span>
            <span class="flex-center text-sm">
              <nuxt-icon class="ml-1.5 mr-0.5" name="headset" />
              {{ $Utils.formatNumber(data.detail?.view_count) }}
            </span>
          </div>
          <div v-if="timeout > 0" class="flex-center mt-1">
            <van-count-down :time="timeout * 1000 * 60" format="mm:ss" @finish="timeout = -1" />
          </div>
        </div>
      </div>

      <div class="mx-3 pb-3">
        <div class="mb-1 flex items-center justify-between gap-1 text-mini text-base13">
          <dx-btn-like
            :id="data.detail?.id"
            :use-toast="false"
            :likes="data.detail?.like_count"
            :size="0.7"
            :like="data.detail?.is_like === 1"
            api="api/audio/like"
            icon="like-o"
            active-icon="like"
          />
          <dx-btn-like
            :id="data.detail?.id"
            :use-toast="false"
            :size="0.7"
            :like="data.detail?.is_favorite === 1"
            :likes="data.detail?.favorite_count"
            api="api/audio/favorite"
            icon="star-o"
            active-icon="star"
            active-color="var(--dx-yellow-color)"
          />
          <div class="flex-col-center" @click="onTip">
            <img class="!size-[24px]" src="~/assets/image-icons/download.png" alt="">
            下载
          </div>
          <div class="flex-col-center" @click="open_time_task">
            <nuxt-icon class="mb-[2px] text-[26px]" name="time" />
            定时
          </div>
          <!-- vip -->
          <div v-if="data.detail?.type === 1" class="flex-col-center" @click="on_buy_all">
            <van-icon class="mb-[2px]" size="0.7rem" name="shopping-cart-o" />
            VIP解锁
          </div>
          <div
            v-if="data.detail?.type === 2 && chapters.length === 1"
            class="flex-col-center"
            @click="on_select_chapter(0, chapters[0])"
          >
            <van-icon class="mb-[2px]" size="0.7rem" name="shopping-cart-o" />
            汤币解锁
          </div>
          <div v-if="data.detail?.type === 2 && is_show_all_buy" class="flex-col-center" @click="on_buy_all">
            <van-icon class="mb-[2px]" size="0.7rem" name="shopping-cart-o" />
            整部购买
          </div>
        </div>
        <xg-music
          v-if="key"
          ref="music"
          v-model:playing="playing"
          :src="select_chapter?.m3u8"
          autoplay
          :end-stop="endStop"
          :chapters="chapters.length"
          :sort="sort"
          @sort="on_sort"
          @switch="on_switch"
          @random="on_random"
          @end="on_end"
        >
          <template #chapters>
            <div class="grid grid-cols-1 gap-1.5">
              <div
                v-for="(chapter, index) in chapters"
                :key="chapter.id"
                class="chapter-item flex items-center pb-1.5 text-[#adadad]"
                :class="{
                  'van-hairline--bottom': index < chapters.length - 1,
                  'is-select': select_chapter.id === chapter.id,
                }"
                @click="on_select_chapter(index, chapter)"
              >
                <div class="w-3.5 text-center">
                  <nuxt-icon
                    v-if="playing && select_chapter.id === chapter.id"
                    class="playing-icon block"
                    name="playing"
                  />
                  <span v-else>
                    {{ sort === 1 ? index + 1 : chapters.length - index }}
                  </span>
                </div>
                <div>
                  <div class="flex max-w-[240px] items-center text-default text-base13">
                    <span class="chapter-name truncate">
                      {{ chapter.name }}
                    </span>
                    <span
                      class="ml-0.5 whitespace-nowrap rounded-lg px-0.5 text-tiny"
                      :class="{
                        'bg-coin': chapter.type === 2,
                        'bg-primary': chapter.type === 1,
                      }"
                    >
                      {{ chapter.type === 1 ? 'VIP' : '汤币' }}
                    </span>
                  </div>
                  <div class="text-mini">
                    {{ timeToDuration(chapter.duration) }}
                  </div>
                </div>
                <div v-if="chapter.is_pay === 0" class="flex-center ml-auto text-sm text-base13">
                  <van-icon class="mr-0.5" size="0.5rem" name="shopping-cart-o" />
                  <span class="ml-auto">{{ chapter.type === 2 ? '购买' : '开通VIP' }}</span>
                </div>
              </div>
            </div>
          </template>
          <template #sort-right>
            <div v-if="is_show_all_buy" class="flex-center text-base13" @click="on_buy_all">
              <van-icon class="mr-0.5" size="0.5rem" name="shopping-cart-o" />
              整部购买
            </div>
          </template>
        </xg-music>
      </div>
    </div>
    <!-- 定时任务 -->
    <van-popup
      v-model:show="show_time_task"
      close-on-click-overlay
      position="bottom"
      :style="{ height: '76%', width: '100%' }"
      :lock-scroll="false"
      closeable
      :overlay="false"
      close-on-popstate
    >
      <div class="container px-1 text-white">
        <div class="mb-2 mt-1.5 text-center">
          <span class="text-center text-2xl">定时关闭</span>
        </div>

        <div class="scroll-container text-base13">
          <van-radio-group v-model="timeout" class="van-hairline--top">
            <van-cell-group inset>
              <van-cell
                v-for="(item,) in TIMES_ITEM"
                :border="false"
                :title="item.title"
                clickable
                @click="on_set_timeout(item)"
              >
                <template #right-icon>
                  <van-radio :name="item.value" />
                </template>
              </van-cell>
            </van-cell-group>
          </van-radio-group>
        </div>
      </div>
    </van-popup>
    <!-- 自定义定时 -->
    <van-dialog v-model:show="show_custom_time" :show-confirm-button="false" @closed="on_custom_close">
      <div class="px-2 py-2.5">
        <van-field
          v-model.number="custom_time_value"
          class="my-textarea"
          type="number"
          placeholder="请输入关闭时间(分钟)"
        />
        <div class="mt-2 grid grid-cols-2 gap-2 px-0.5">
          <dx-button color="var(--dx-base5-color)" :round="false" @click="close_custom_time">
            取消
          </dx-button>
          <dx-button :round="false" @click="on_set_custom_time">
            确认
          </dx-button>
        </div>
      </div>
      <div />
    </van-dialog>
  </div>
</template>

<style lang="postcss" scoped>
.container {
  --van-notice-bar-text-color: #fff;
}
.my-textarea :deep(.van-field__control) {
  background-color: var(--dx-base1-color) !important;
  padding: 8px;
  border-radius: 5px;
}
:deep(.van-notice-bar__wrap) {
  justify-content: center;
}
.audio-center {
  width: 244px;
  height: 244px;
  position: relative;
  margin: 60px;
}
.audio-center--inner {
  background-image: url(@assets/images/resource/audio/bg.png);
  background-size: contain;
  width: 244px;
  height: 244px;
  animation: rotate 16s linear infinite;
  animation-play-state: paused;
}
.audio-cover {
  width: 170px;
  height: 170px;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  animation: re-rotate 20s linear infinite;
  animation-play-state: paused;
}

.is-playing {
  .audio-center--inner {
    animation-play-state: running;
  }
  .audio-cover {
    animation-play-state: running;
  }

  .groove {
    left: calc(50% + 24px);
    transform: translateX(-50%) rotateZ(3deg);
  }
}
.chapter-item {
  &.is-select {
    color: var(--dx-primary-color);
    .chapter-name {
      color: var(--dx-primary-color);
    }
  }
}

.playing-icon {
  :deep(svg) {
    transform-origin: center center;
    transform: rotate(180deg);
    width: 100%;
    .bar {
      animation: grow infinite alternate;
    }
    .bar:nth-child(1) {
      --mini: 8px;
      --h: 20px;
      animation-delay: 0;
      animation-duration: 0.6s;
    }
    .bar:nth-child(2) {
      --mini: 6px;
      --h: 16px;
      animation-delay: 0;
      animation-duration: 0.3s;
    }
    .bar:nth-child(3) {
      --mini: 12px;
      --h: 18px;
      animation-delay: 0;
      animation-duration: 0.5s;
    }
    .bar:nth-child(4) {
      --mini: 2px;
      --h: 10px;
      animation-delay: 0;
      animation-duration: 0.2s;
    }
  }
}

.base,
.groove {
  position: absolute;
  z-index: 1;
}

.groove {
  width: 64px;
  height: 96px;
  top: 4px;
  transform: translateX(-50%) rotateZ(-40deg);
  /* transform: translateX(-50%); */
  left: calc(50% + 24px);
  transform-origin: top left;
  transition: all 0.3s;
}

.base {
  left: 50%;
  width: 20px;
  height: 24px;
  z-index: 2;
  transform: translateX(-50%);
}

.bg-coin {
  background: linear-gradient(to right, #ffc501, #ffb250);
  color: var(--dx-tag-active-color);
}

@keyframes grow {
  0% {
    height: var(--mini); /* 初始高度 */
  }
  100% {
    height: var(--h); /* 最大高度 */
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes re-rotate {
  from {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  to {
    transform: translate(-50%, -50%) rotate(-360deg);
  }
}
:deep(.van-cell-group--inset) {
  margin: 0;
}
:deep(.van-cell) {
  padding-left: 4px;
  padding-right: 4px;
}

.audio-title {
  :deep(.van-nav-bar__title) {
    width: 100%;
    flex: 1;
  }
}
</style>
