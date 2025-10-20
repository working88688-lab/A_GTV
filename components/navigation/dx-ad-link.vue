<script setup lang="ts">
import type { AdItem } from '~/types'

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
function toCharge(type = 0) {
  __.$NavigateTo(`/my/recharge?type=${type}`)
}

function toTagList(url: string) {
  __.$NavigateTo(`/?id=${url}&title=${url}`)
}

function toDetail(id: string) {
  __.$NavigateTo(`/player?id=${id}`)
}

function toEveryday() {
  __.$NavigateTo(`/daily-pick`)
}

function toPost(id: string) {
  __.$NavigateTo(`/post-detailid=${id}`)
}

const clickApi = __.$Api.createGtvApi({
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
      toWebView()
      break
    case 4:
      toDetail(url)
      break
    case 6:
      toCharge()
      break

    case 10:
      toCharge()
      break
    case 11:
      toCharge(1)
      break
    case 12:
      toEveryday()
      break
    case 15:
      toTagList(url)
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
