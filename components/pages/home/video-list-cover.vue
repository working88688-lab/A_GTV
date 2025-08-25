<script setup lang="ts">
const props = defineProps<{
  list: any[]
}>()

</script>

<template>
  <div class="video-list-wrapper px-2.2 mt-2 dx-grid-2">
    <recommend-item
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
