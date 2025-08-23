<script setup lang="ts">
const props = defineProps<{
  items?: any[]
}>()
const router = useRouter()
const data = [
  {name: '标签1', id: 1},
  {name: '标签2', id: 1},
  {name: '标签3', id: 1},
  {name: '标签4', id: 1},
  {name: '标签5', id: 1},
]

function labelClickTap(item: any) {
  console.log(item);
  router.push('/label-detail')
}
</script>


<template>
  <div class="label-wrapper flex">
    <div class="label text-normal" v-for="item in data" @click="labelClickTap(item)">{{ item.name }}</div>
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