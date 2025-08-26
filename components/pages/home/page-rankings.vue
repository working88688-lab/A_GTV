<script setup lang="ts">
const props = defineProps<{
  tab: any
  subTab: any
}>()
</script>


<template>
  <div class="container relative">
    <div>{{ props.tab.title }}</div>

    <div>{{ props.subTab.title }}</div>
  </div>
</template>

<style lang="less" scoped></style>