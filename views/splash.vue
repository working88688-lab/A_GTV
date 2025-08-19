<script setup lang="ts">
import type { Swiper as SwiperClass } from 'swiper'

import { Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const modules = [Pagination, Navigation]
const showBtn = ref(false)

const __ = useNuxtApp()
const { aff_code } = useAppConfig().splash

const MAX_COUNT = 4
const cutdown = ref(MAX_COUNT)
const percent = ref(MAX_COUNT)
const svg_dash_offset = computed(() => {
  return (percent.value / MAX_COUNT) * 126
})

const router = useRouter()
let cancelId: any

function imgFinish() {
  showBtn.value = true
  const startAt = Date.now()

  function tick() {
    cancelId = requestAnimationFrame(() => {
      const now = Date.now()
      const diffMillisecond = now - startAt
      const diff = Math.floor(diffMillisecond / 1000)
      const lastime = MAX_COUNT - diff
      cutdown.value = lastime
      percent.value = Number((MAX_COUNT - (diffMillisecond / 1000)).toFixed(1))

      if (diff >= MAX_COUNT - 0.5) {
        router.replace('/home')
        cancelAnimationFrame(cancelId)
      }
      else {
        tick()
      }
    })
  }

  tick()
}
const globalStore = useGlobalStore()
const ads = computed(() => {
  return globalStore.config.ads ? Array.isArray(globalStore.config.ads) ? globalStore.config.ads : [globalStore.config.ads] : []
})

async function getImg() {
  if (ads.value.length) {
    imgFinish()
  }
  else {
    router.replace('/home')
  }
}

const userStore = useUserStore()
onMounted(() => {
  getImg()
  // 获取渠道参数
  const affCode = getUrlParams(aff_code)

  if (affCode && !__.$Store.user.u.invited_by) {
    const invitation = __.$Api.createApi({
      url: 'api/user/invitation',
      axiosConfig: {
        showError: false,
        throwError: false,
      },
    })
    invitation({
      aff_code: affCode,
    }).then(() => {
      userStore.info()
    })
  }
})

onBeforeUnmount(() => {
  if (cancelId) {
    cancelAnimationFrame(cancelId)
    cancelId = null
  }
})
</script>

<template>
  <div class="container">
    <div class="welcome-ad">
      <Swiper :modules="modules" :slides-per-view="1" class="app-swiper w-full h-full">
        <SwiperSlide
          v-for="(item, index) in ads"
          :key="item.id"
        >
          <dx-link
            class="block w-full h-full"
            :to="item.url"
            external
            target="__blank"
          >
            <dx-image :key="index" :src="item.img_url" />
          </dx-link>
        </SwiperSlide>
      </Swiper>
      <div v-if="showBtn" class="welcome-ad-btn">
        <div class="relative h-full w-full">
          <svg
            xmlns="https://www.w3.org/2000/svg"
            class="scroll-btn-circles h-full w-full -rotate-90"
            width="44"
            height="44"
            viewport="0 0 44 44"
          >
            <circle
              class="progress-bar"
              cx="22"
              cy="22"
              r="20"
              stroke-linecap="round"
              stroke="#fff"
              stroke-width="2px"
              style="stroke-dasharray: 126; stroke-dashoffset: 126"
              :style="{
                'stroke-dashoffset': svg_dash_offset,
              }"
            />
          </svg>
          <span class="cut-text translate-50 absolute left-1/2 top-1/2">
            {{ cutdown > 0 ? cutdown + 1 : 0 }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.welcome-ad {
  position: fixed;
  top: 0;
  bottom: 0;
  left: auto;
  width: var(--device-width);
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  object-fit: cover;
  .welcome-ad-btn {
    position: absolute;
    z-index: 4;
    top: calc(constant(safe-area-inset-top) + 20px);
    top: calc(env(safe-area-inset-top) + 20px);
    right: 15px;
    border-radius: 50%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 14px;
    /* prettier-ignore */
    width: 44PX;
    /* prettier-ignore */
    height: 44PX;
  }
}

.progress-bar {
  transition: stroke-dashoffset 0.1s ease; /* 过渡效果 */
}

.cut-text {
  /* prettier-ignore */
  font-size: 14PX;
}
</style>
