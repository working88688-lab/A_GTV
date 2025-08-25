<script setup lang="ts">
const props = defineProps<{
  list: any[]
}>()

</script>

<template>
  <div class="video-list-wrapper dx-grid-2 px-0">
    <video-item
      v-for="(item, _index) in props.list"
      :key="item.id + _index"
      :item="item"
    />
  </div>
</template>

<style lang="less" scoped>
.video-list-wrapper {
  gap: 12px 7px;
}
</style>
