<script setup lang="ts">
const route = useRoute()

useNavbarTitle()

const loading = ref(true)

function onLoad() {
  loading.value = false
}

function onError() {
  loading.value = false
}

</script>

<template>
  <div class="container">
    <dx-spin v-show="loading" />
    <iframe
      v-if="route.query.url"
      :style="{
        width: '100%',
        height: '100%',
      }"
      :src="route.query.url as string"
      frameBorder="0"
      @load="onLoad"
      @error="onError"
    />
  </div>
</template>

<style scoped></style>
