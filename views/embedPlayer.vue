<script setup lang="ts">
useNavbarTitle()
const { isPageActive } = usePageActive()

const { key } = useKeepAlive({

})
</script>

<template>
  <div v-if="key" :key class="container">
    <xg-player
      ref="playerRef"
      :active="isPageActive"
      autoplay
      :src="$route.query.url"
      :poster="$route.query.poster"
    />
  </div>
</template>

<style scoped>

</style>
