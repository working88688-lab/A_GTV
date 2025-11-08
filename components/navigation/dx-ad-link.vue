<script setup lang="ts">
import type { AdItem } from '~/types'
// 1 => '1',//外部跳转连接
//   2 => '2',//内部跳转标签
//   3 => '3',//内部跳转连接
//   4 => '4',//内部跳转视频详情
// // 5 => '直接安装App',
//   6 => '6',//跳转到VIP
//   7 => '7',//跳转金币商城
const props = defineProps<{
  data: AdItem
}>()

const emit = defineEmits<{
  click: []
}>()

const __ = useNuxtApp()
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
const clickApi = __.$Api.createApi({
  url: 'api/system/adsclick',
  axiosConfig: {
    showError: false,
    throwError: false,
  },
})
function onClick() {

  emit('click')
  clickApi({
    id: props.data.id,
  })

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
</script>

<template>
  <div @click.stop.prevent="onClick">
    <slot />
  </div>
</template>
