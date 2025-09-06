<template>
  <van-search 
    v-model="searchValue"
    class="user-search" 
    background="transparent" 
    shape="round" 
    :placeholder=placeholder
    @search="search"
    @click-right-icon="search"
  >
    <template #left-icon/>
    <template #right-icon>
      <img class="w-[10.6px]" src="~/assets/images/search.png">
    </template>
  </van-search>
</template>

<script setup lang="ts">
const emits = defineEmits(['search'])
const props = withDefaults(
  defineProps<{
    placeholder?: string
  }>(),
  {
    placeholder: '输入您想搜索的关键词'
  }
)
const searchValue = ref('')

function search() {
  emits('search', searchValue.value)
}
</script>

<style lang="less" scoped>
.user-search {
  margin-bottom: 15px;
  padding: 0;

  :deep(.van-search__content--round) {
    background-color: rgba(255, 255, 255, 0.1);

    input {
      font-size: 12.5px;

      &::placeholder {
        color: rgba(255, 255, 255, 0.5);
      }
    }
  }
}
</style>