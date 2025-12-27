<script setup lang="ts">
import { useIntersectionObserver } from '@vueuse/core'
import type { AdItem } from '~/types'
// 1 => '1',//外部跳转连接
//   2 => '2',//内部跳转标签
//   3 => '3',//内部跳转连接
//   4 => '4',//内部跳转视频详情
// // 5 => '直接安装App',
//   6 => '6',//跳转到VIP
//   7 => '7',//跳转金币商城
const props = defineProps<{
  data: AdItem,
  adType?: string
  adName?: string
  adKey?: string | number
  index?: number
  isVirtual?: boolean
  traceClickData?: any
  traceShowData?: any
}>()

const emit = defineEmits<{
  click: []
}>()

const __ = useNuxtApp()
const route = useRoute()
function toWebView() {
  __.$Utils.onWinOpen(props.data.url)
}
function toCharge() {
  __.$NavigateTo(`/my/recharge`)
}

function toTagList(url: string) {
  __.$NavigateTo(`/tag?_type=discover&title=${url}&has_sort=1&tag=${url}`)
}

function toDetail(id: string) {
  __.$NavigateTo(`/player?type=1&id=${id}`)
}

function toVip() {
  __.$NavigateTo('/my/vip')
}
// const clickApi = __.$Api.createApi({
//   url: 'api/system/adsclick',
//   axiosConfig: {
//     showError: false,
//     throwError: false,
//   },
// })
const page_key = ((route.name as string) || '').replace(/-/g, '_')
const page_name = route.meta?.title || route.meta?.trackPageName
const ad_type = props.adType || 'banner'

const name = computed(() => {
  return [page_name, props.adName, props.index].filter(i => i).join('_')
})
function onClick() {
  emit('click')
  // clickApi({
  //   id: props.data.id,
  // })
  const url = props.data.url
  switch (props.data.type) {
    case 1:
      toWebView()
      break
    case 2:
      toTagList(url)
      break
    case 3:
      toWebView()
      break
    case 4:
      toDetail(url)
      break
    case 6:
      toVip()
      break
    case 7:
      toCharge()
      break
    default:
      toWebView()
      break
  }
}

const target = useTemplateRef('link')

const { stop } = useIntersectionObserver(target, ([entry]) => {
  if (entry?.isIntersecting) {
    if (!props.isVirtual) {
      __.$Tracker.trackAdImpression(
        props.traceShowData || {
          page_key: props.data.page_key || page_key,
          ad_type: props.data.ad_type || ad_type,
          page_name: props.data.page_name || page_name,
          ad_slot_key: props.data.advertise_location_code,
          ad_slot_name: props.data.ad_slot_name || name.value || props.data.title,
          ad_id: props.data.advertise_code,
          creative_id: props.data.creative_id || ''
        }
      )
    }

    stop()
  }
})
</script>

<template>
  <report-click-item stop-propagation :data="props.traceClickData || {
      page_key: props.data.page_key || page_key,
      ad_type: props.data.ad_type || ad_type,
      page_name: props.data.page_name || page_name,
      ad_slot_key: props.data.advertise_location_code,
      ad_slot_name: props.data.ad_slot_name || name || props.data.title,
      ad_id: props.data.advertise_code,
      creative_id: props.data.creative_id || '',
      event: 'ad_click'
    }">
    <div ref="link" v-bind="$attrs" class="tracker-item cursor-pointer" @click="onClick">
      <slot></slot>
    </div>
  </report-click-item>
</template>
