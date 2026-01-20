<script setup lang="ts">
import { CustomProgress, MiniProgress, Time } from '@utils/player'
import { Events, I18N, SimplePlayer } from 'xgplayer'
import HlsJsPlugin from 'xgplayer-hls.js'
import ZH from 'xgplayer/es/lang/zh-cn'
import Enter from 'xgplayer/es/plugins/enter'
import Error from 'xgplayer/es/plugins/error'
import Fullscreen from 'xgplayer/es/plugins/fullscreen'
import Loading from 'xgplayer/es/plugins/loading'
import Mobile from 'xgplayer/es/plugins/mobile'
import Play from 'xgplayer/es/plugins/play'
import Poster from 'xgplayer/es/plugins/poster'
import Start from 'xgplayer/es/plugins/start'

// import Time from 'xgplayer/es/plugins/time'
import Volume from 'xgplayer/es/plugins/volume'

import startPause from '~/assets/images/startPause.png'
import startPlay from '~/assets/images/startPlay.png'

import '~/assets/styles/xgplayer.css'

const props = withDefaults(
  defineProps<{
    src?: string
    autoplay?: boolean
    loop?: boolean
    short?: boolean
    active?: boolean
    poster?: string
    previewConfig?: {
      mode: number // 0 不是预览， 1为预览
      time?: number // 可预览时间 不传则默认预览完
    }
    disabled?: boolean
    playOnActivated?: boolean
    destroyOnDeactivated?: boolean
    videoInfo?: any
    controls?: boolean
  }>(),
  {
    src: undefined,
    autoplay: true,
    loop: false,
    short: false,
    active: true,
    poster: undefined,
    previewConfig: () => ({
      mode: 1,
    }),
    disabled: false,
    playOnActivated: true,
    destroyOnDeactivated: false,
    controls: true,
  },
)

const emit = defineEmits<{
  end: []
}>()

// 启用中文
I18N.use(ZH)

const __ = useNuxtApp()
const { cryptoImage } = useImageCrypto()
const _poster = ref('')
const playerRef = ref<HTMLVideoElement>()

let xg_player: SimplePlayer | null

const playing = defineModel<boolean>('playing', {
  default: false,
})

function on_play(e: any) {
  playing.value = true
}

function on_paused(e: any) {
  playing.value = false
}

function proxy_player<K extends keyof SimplePlayer>(action: K) {
  xg_player?.[action]?.()
}

function ended(e: any) {
  const { currentTime, duration } = e
  const { mode, time } = props.previewConfig
  if (mode === 1) {
    if (!time && Math.ceil(currentTime) >= Math.floor(duration)) {
      emit('end')
    }
  }

  // emit('end')
}

function onVolumeChange(e: any) {
  __.$Store.player.update_autoplay_muted(e.muted)
}

function onError(e: any) {
  if (e.errorType === 'media' && xg_player) {
    xg_player.resetState()
  }
}

function getVideoInfo() {
  const { duration: video_duration, currentTime: play_duration } = (xg_player || {}) as SimplePlayer
  return {
    video_duration: video_duration || props.videoInfo.duration || 0,
    play_duration,
    play_progress:
      !play_duration || !video_duration ? 0 : (parseFloat((play_duration / video_duration).toFixed(2)) * 100).toFixed(0)
  }
}

async function init_player() {
  const base_option = {
    el: playerRef.value,
    width: '100%',
    height: '100%',
    lang: 'zh-cn',
    playsinline: true,
    autoplayMuted: __.$Store.player.autoplayMuted,
    autoplay: props.autoplay,
    loop: props.loop,
    url: props.src,
    poster: {
      poster: _poster.value,
      hideCanplay: true,
    },
    miniprogress: true,
    volume: 1,
    icons: {
      startPlay,
      startPause,
      loadingIcon: `<div class="xgplayer-enter-spinner"><div class="xgplayer-enter-bar1"></div><div class="xgplayer-enter-bar2"></div><div class="xgplayer-enter-bar3"></div><div class="xgplayer-enter-bar4"></div><div class="xgplayer-enter-bar5"></div><div class="xgplayer-enter-bar6"></div><div class="xgplayer-enter-bar7"></div><div class="xgplayer-enter-bar8"></div><div class="xgplayer-enter-bar9"></div><div class="xgplayer-enter-bar10"></div><div class="xgplayer-enter-bar11"></div><div class="xgplayer-enter-bar12"></div></div>`,
    },
    commonStyle: {
      playedColor: 'rgb(255,1,54)',
      sliderBtnStyle: {
        background: 'rgb(255,255,254, 0.4)',
      },
    },
    controls: props.controls,
    plugins: [Start, Enter, Loading, Mobile, CustomProgress, MiniProgress, Time, Play, Error, Poster, Volume] as any,
  }
  if (!props.short) {
    base_option.plugins.push(Fullscreen)
  }

  if (HlsJsPlugin.isSupported()) {
    xg_player = new SimplePlayer({
      ...base_option,
      plugins: [...base_option.plugins, HlsJsPlugin],
    })
  }
  else if (document.createElement('video').canPlayType('application/vnd.apple.mpegurl')) {
    xg_player = new SimplePlayer(base_option)
  }
  else {
    xg_player = new SimplePlayer(base_option)
  }

  xg_player.on(Events.ENDED, ended)
  xg_player.on(Events.VOLUME_CHANGE, onVolumeChange)
  xg_player.on(Events.ERROR, onError)
  xg_player.on(Events.PLAY, on_play)
  xg_player.on(Events.PAUSE, on_paused)
  // 视频埋点
  if (props.videoInfo) {
    // @ts-ignore

    let seek_at = 0
    const event = 'video_event'
    xg_player.on(Events.PLAY, () => {
      setTimeout(() => {
        __.$Tracker.trackVideoEvent({
          event,
          ...props.videoInfo,
          video_behavior_key: 'video_play',
          ...getVideoInfo(),
          video_behavior_name: '播放'
        })
      })
    })
    xg_player.on(Events.PAUSE, () => {
      __.$Tracker.trackVideoEvent({
        event,
        ...props.videoInfo,
        video_behavior_key: 'video_pause',
        ...getVideoInfo(),
        video_behavior_name: '暂停'
      })
    })
    xg_player.on(Events.ENDED, () => {
      __.$Tracker.trackVideoEvent({
        event,
        ...props.videoInfo,
        video_behavior_key: 'video_complete',
        ...getVideoInfo(),
        video_behavior_name: '播放完成'
      })
    })
    xg_player.on(Events.TIME_UPDATE, () => {
      seek_at = xg_player?.currentTime
    })
    xg_player.on(Events.SEEKING, () => {
      const diff = xg_player?.currentTime - seek_at
      __.$Tracker.trackVideoEvent({
        event,
        ...props.videoInfo,
        video_behavior_key: diff > 0 ? 'video_forward' : 'video_rewind',
        ...getVideoInfo(),
        video_behavior_name: diff > 0 ? '前进' : '后退'
      })
    })
    __.$Tracker.trackVideoEvent({
      event,
      ...props.videoInfo,
      video_behavior_key: 'video_view',
      video_behavior_name: '展示'
    })
  }
}

function _destroy() {
  if (xg_player) {
    playing.value = false
    xg_player.src = ''
    xg_player.off(Events.ENDED, ended)
    xg_player.off(Events.VOLUME_CHANGE, onVolumeChange)
    xg_player.off(Events.ERROR, onError)
    xg_player.off(Events.PLAY, on_play)
    xg_player.off(Events.PAUSE, on_paused)
    xg_player.destroy()
    xg_player = null
  }
}

watchEffect(async () => {
  if (props.poster && !_poster.value) {
    cryptoImage(props.poster).then((poster) => {
      _poster.value = poster as string
      if (xg_player) {
        xg_player.poster = poster
      }
    })
  }

  if (props.src && props.active && !props.disabled) {
    await nextTick()
    if (!xg_player && playerRef.value) {
      init_player()
    }
  }
})

watch(
  () => props.active,
  (val) => {
    if (xg_player) {
      if (val) {
        if (props.autoplay) {
          xg_player.play()
        }
      }
      else {
        xg_player.pause()
        if (props.destroyOnDeactivated) {
          _destroy()
        }
      }
    }
  },
)

watch(
  () => props.src,
  (val, oldV) => {
    if (xg_player && val && oldV && val !== oldV) {
      xg_player.playNext({
        url: val,
        poster: _poster.value,
      })
    }
  },
)

if (props.playOnActivated) {
  onActivated(() => {
    if (xg_player) {
      xg_player.play()
    }
  })
}

onDeactivated(() => {
  if (xg_player) {
    xg_player.pause()
  }
})

onBeforeUnmount(() => {
  _destroy()
})

defineExpose({
  proxy_player,
  getReportInfo: getVideoInfo
})
</script>

<template>
  <div class="dx-xg-player">
    <div
      class="dx-xg-player-poster flex-center"
      :style="{
        backgroundImage: `url(${_poster})`,
      }"
    >
      <img class="icon-play" :src="startPlay" alt="">
    </div>
    <div ref="playerRef" class="dx-xg-player--placeholder" />
  </div>
</template>

<style lang="postcss">
@import '@styles/xgplayer-custom.css';
</style>
