<script setup lang="ts">
const __ = useNuxtApp()
const globalStore = useGlobalStore()

const { isMobile, isSafari, isAndroid, isIos } = useDevice()

const userStore = useUserStore()
const isPwaMode = computed(() => {
  return isPWA()
})

const ua = window.navigator.userAgent.toLowerCase()

function isIosWkWebView() {
  return isIos && !ua.includes('safari') && ua.includes('mobile')
}
function onClick() {
  if (isMobile) {
    if (isAndroid) {
      window.location.href = globalStore.config.versionMsg.apk
    }
    else {
      if (isSafari) {
        const affCode = getUrlParams('aff_code')
        window.location.href = `${globalStore.config.pwa_download_url}/index.php/index/mobileConfig?aff_code=${affCode}`
        setTimeout(() => {
          window.location.href = `${globalStore.config.pwa_download_url}/image/mobile/embedded.mobileprovision`
        }, 1600)
      }
      else {
        __.$Alert('请在safari浏览器打开')
      }
    }
  }
  else {
    window.open(userStore.u.aff_url, '__blank')
  }
}
</script>

<template>
  <div
    v-if="!isPwaMode && !isIosWkWebView()"
    class="flex items-center py-[6px] px-2.5 absolute bottom-3 z-10 text-normal left-1/2 -translate-x-1/2 bg-primary rounded-lg shadow-lg cursor-pointer"
    @click="onClick"
  >
    <img class="size-2 mr-1 rounded-sm" src="@assets/images/logo.png" alt="logo">汤头条app内打开
  </div>
</template>

<style scoped>

</style>
