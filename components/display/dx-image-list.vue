<template>
  <div class="dx-image-list">
    <div class="grid grid-cols-1 gap-0.5" v-if="showAll">
      <dx-image :key="index" :src="item" v-for="(item, index) in list"></dx-image>
    </div>
    <div class="grid grid-cols-3 gap-1" v-else>
      <div v-if="list[0]" class="col-span-2">
        <dx-image :src="list[0]"></dx-image>
      </div>
      <div class="grid grid-cols-1 gap-1" v-if="list.length > 2">
        <dx-image v-if="list[1]" :src="list[1]"></dx-image>
        <dx-image v-if="list[2]" :src="list[2]"></dx-image>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    list: string[]
    showAll?: boolean
  }>(),
  {
    showAll: false,
    list: () => []
  }
)
</script>
