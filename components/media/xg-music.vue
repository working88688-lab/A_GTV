<script setup lang="ts">
import { Time } from '@utils/player'
import { Events, SimplePlayer } from 'xgplayer'
import HlsJsPlugin from 'xgplayer-hls.js'

import Progress from 'xgplayer/es/plugins/progress'

import '~/assets/styles/xgplayer.css'

const props = withDefaults(
  defineProps<{
    src?: string
    autoplay?: boolean
    disabled?: boolean
    chapters?: number
    endStop?: boolean
    sort: number
  }>(),
  {
    src: undefined,
    autoplay: true,
    disabled: false,
    endStop: false,
  },
)

const emit = defineEmits<{
  end: []
  sort: [e: number]
  switch: [e: number]
  random: []
}>()

function on_sort(_d: number) {
  emit('sort', _d)
}

const playing = defineModel<boolean>('playing', {
  default: false,
})

const { value: show_list_menu, open: open_list_menu, close } = useBoolean()
const mode = ref(1) // 1 单曲循环，0 ；-1 随机循环， 0 列表循环

const playerRef = ref<HTMLElement>()

let xg_player: SimplePlayer | null

function ended(e: any) {
  emit('end')

  if (!props.disabled && !props.endStop) {
    if (mode.value === -1) {
      emit('random')
    }
    else if (mode.value === 0) {
      emit('switch', 1)
    }
    else {
      xg_player?.replay()
    }
  }
}

function on_switch(_d: number) {
  emit('switch', _d)
}

function change_mode(_mode: number) {
  mode.value = _mode
  xg_player!.loop = _mode === 1 || props.chapters === 1
}

function on_play(e: any) {
  if (props.src) {
    playing.value = true
  }
}

function on_paused(e: any) {
  playing.value = false
}

function onError(e: any) {
  playing.value = false
  if (e.errorType === 'media' && xg_player) {
    xg_player.resetState()
  }
}

function proxy_player<K extends keyof SimplePlayer>(action: K) {
  xg_player?.[action]?.()
}

function toggle(action: 'play' | 'pause') {
  if (props.src) {
    proxy_player(action)

    playing.value = !playing.value
  }
  else {
    emit('switch', 0)
  }
}

function get_default_config() {
  return {
    el: playerRef.value,
    width: '100%',
    height: '1.2rem',
    lang: 'zh-cn',
    autoplay: true,
    url: props.src,
    controls: {
      autoHide: false,
    },
    loop: props.chapters === 1,
    volume: 1,
    commonStyle: {
      playedColor: '#ffffff',
    },
    plugins: [Time, Progress] as any,
  }
}

async function init_player() {
  const base_option = get_default_config()

  if (document.createElement('video').canPlayType('application/vnd.apple.mpegurl')) {
    xg_player = new SimplePlayer(base_option)
  }
  else if (HlsJsPlugin.isSupported()) {
    xg_player = new SimplePlayer({
      ...base_option,
      plugins: [...base_option.plugins, HlsJsPlugin],
    })
  }
  else {
    xg_player = new SimplePlayer(base_option)
  }

  xg_player.on(Events.PLAY, on_play)
  xg_player.on(Events.PAUSE, on_paused)
  xg_player.on(Events.ENDED, ended)
  xg_player.on(Events.ERROR, onError)
}

function _destroy() {
  if (xg_player) {
    xg_player.src = ''
    xg_player.off(Events.ENDED, ended)
    xg_player.off(Events.ERROR, onError)
    xg_player.off(Events.PLAY, on_play)
    xg_player.off(Events.PAUSE, on_paused)
    xg_player.destroy()
    xg_player = null
  }
}

watch(
  () => props.src,
  (val, oldV) => {
    if (xg_player) {
      if (val && val !== oldV) {
        _destroy()
        init_player()
      }
    }
    else {
      nextTick(() => {
        init_player()
      })
    }
  },
  {
    immediate: true,
  },
)

onActivated(() => {
  if (xg_player && props.src) {
    xg_player.play()
  }
})

onDeactivated(() => {
  if (xg_player && props.src) {
    xg_player.pause()
  }
})

onBeforeUnmount(() => {
  _destroy()
})

onMounted(() => {
  if (!xg_player && playerRef.value) {
    init_player()
  }
})

useDeactivated(close)

defineExpose({
  close_chapters_menu: close,
  proxy_player,
})
</script>

<template>
  <div class="dx-music-player">
    <slot />
    <div ref="playerRef" class="dx-xg-player--placeholder" />

    <div class="mt-1.5 flex items-center text-tiny justify-between">
      <div class="min-w-[26px]">
        <div v-show="mode === 0" class="text-center" @click="change_mode(-1)">
          <img
            class="!h-[20px] !w-[26px] mx-auto mb-1"
            src="@assets/image-icons/list.png"
            alt=""
          >
          列表循环
        </div>
        <div v-show="mode === 1" class="text-center" @click="change_mode(0)">
          <img
            class="!h-[20px] !w-[26px] mx-auto mb-1"
            src="@assets/image-icons/loop.png"
            alt=""
          >
          单曲循环
        </div>

        <div v-show="mode === -1" class="text-center" @click="change_mode(1)">
          <img
            class="!h-[20px] !w-[26px] mx-auto mb-1"
            src="@assets/image-icons/rand.png"
            alt=""
          >
          随机播放
        </div>
      </div>
      <div class="text-center">
        <div class="h-[18px] w-[16px] mx-auto mb-1" @click="on_switch(-1)">
          <img src="@assets/image-icons/prev.png" alt="">
        </div>
        上一集
      </div>
      <div class="mb-2 size-4 flex-center bg-white rounded-full">
        <nuxt-icon
          class="text-4xl text-black"
          :name="playing ? 'pause' : 'play'"
          @click="toggle(playing ? 'pause' : 'play')"
        />
      </div>
      <div class="text-center">
        <div class="h-[18px] w-[16px] mx-auto mb-1" @click="on_switch(1)">
          <img src="@assets/image-icons/next.png" alt="">
        </div>
        下一集
      </div>
      <div class="text-center">
        <div class="h-[24px] w-[24px] mx-auto mb-1" @click="open_list_menu">
          <img src="@assets/image-icons/menu.png" alt="">
        </div>
        目录
      </div>
    </div>

    <van-popup
      v-model:show="show_list_menu"
      close-on-click-overlay
      position="bottom"
      :style="{ height: '76%', width: '100%' }"
      :lock-scroll="false"
      closeable
      :overlay="false"
      close-on-popstate
    >
      <div class="container px-1 text-white">
        <div class="mb-2 mt-1.5 grid grid-cols-3">
          <span class="text-center text-2xl col-start-2">播放列表</span>
        </div>
        <div class="van-hairline--bottom mb-1 flex items-center justify-between pb-1 text-sm">
          <div v-if="props.sort === 1" class="flex items-center text-sm text-[#adadad]" @click="on_sort(-1)">
            <div class="mr-0.5 h-[10px] w-[12px]">
              <img src="@assets/image-icons/asc.png" alt="">
            </div>
            正序
          </div>
          <div v-else class="flex items-center text-sm text-[#adadad]" @click="on_sort(1)">
            <div class="mr-0.5 h-[10px] w-[12px]">
              <img src="@assets/image-icons/dsc.png" alt="">
            </div>
            倒序
          </div>

          <slot name="sort-right" />
        </div>
        <div class="scroll-container !overflow-auto">
          <slot name="chapters" />
        </div>
      </div>
    </van-popup>
  </div>
</template>

<style lang="postcss">
.dx-music-player {
  .xgplayer {
    overflow: visible;
    background-color: transparent;
    .xg-inner-controls {
      position: relative;
      height: 0;
      top: 50%;
      left: 0;
      transform: translateY(-50%);
    }
    .xg-right-grid {
      flex: 0;
    }
    .xgplayer-time {
      width: 100%;
      display: flex !important;
      justify-content: space-between;
      height: 20px;
    }
    .time-separator {
      display: none;
    }
    .xg-left-grid {
      width: 100%;
    }
    .xg-center-grid {
      padding-bottom: 0;
    }
    .xgplayer-progress-outer {
      height: 4px;
    }
  }

  .time-current,
  .time-duration {
    color: #a7a9ab;
  }
}
</style>
