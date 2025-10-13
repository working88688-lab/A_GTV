<script setup lang="ts">
const props = defineProps<{
  items?: any[]
}>()
</script>

<template>
  <div class="label-wrapper flex">
    <dx-link
      v-for="item in items"
      :key="item.id"
      class="label text-normal"
      :to="`/tag?_type=home&construct_id=${item.id}&title=${item.title}&has_sort=1`"
    >
      {{ item.title }}
    </dx-link>
  </div>
</template>

<style lang="less" scoped>
.label-wrapper {
  flex-wrap: wrap;
  gap: 8.5px 6px;
  margin-bottom: 16px;

  .label {
    flex: 0 0 calc(25% - 4.5px);
    box-sizing: border-box;

    height: 27.5px;
    flex-grow: 0;
    border-radius: 4px;
    background-color: var(--bg-label);

    color: var(--color-text);
    text-align: center;
    line-height: 27.5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
</style>
