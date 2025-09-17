<script setup lang="ts">
const props = defineProps<{
  items?: any[]
}>()
const router = useRouter()

function labelClickTap(item: any) {
  router.push('/label-detail')
}
</script>


<template>
  <div class="label-wrapper flex">
    <div class="label text-normal" v-for="item in items" @click="labelClickTap(item)">{{ item.title }}</div>
  </div>
</template>

<style lang="less" scoped>
.label-wrapper {
  flex-wrap: wrap;
  gap: 8.5px 6px;
  margin: 20px 0 4px;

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