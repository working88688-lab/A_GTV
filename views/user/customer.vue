<script setup lang="ts">
const __ = useNuxtApp()
const webviewUrl = ref('')
const getConfig = __.$Api.createApi({
  url: '/api/users/customer_conf'
})
const loading = ref(true)

function onLoad() {
  loading.value = false
}

function onError() {
  loading.value = false
}
onMounted(async () => {
  const res = await getConfig({}) as any
  webviewUrl.value = res?.data?.url ?? ''
})
</script>

<template>
  <div class="container">
    <dx-spin v-show="loading" />
    <iframe
      v-if="webviewUrl"
      :style="{
        width: '100%',
        height: '100%',
      }"
      :src="webviewUrl as string"
      frameBorder="0"
      @load="onLoad"
      @error="onError"
    />
  </div>
</template>
