<script setup lang="ts">
const props = defineProps<{
  poster?: string
}>()
</script>

<template>
  <div class="dx-cover relative overflow-hidden">
    <div class="h-full">
      <dx-image class="dx-cover-poster rounded-sm" :src="props.poster" />
      <slot />
    </div>
  </div>
</template>

<style scoped></style>
