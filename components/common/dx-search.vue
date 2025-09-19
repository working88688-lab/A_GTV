<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    placeholder?: string
  }>(),
  {
    placeholder: '输入您想搜索的关键词',
  },
)
const emits = defineEmits(['search'])
const searchValue = ref('')

function search() {
  emits('search', searchValue.value)
}
</script>

<template>
  <van-search
    v-model="searchValue"
    class="user-search"
    background="transparent"
    shape="round"
    :placeholder="placeholder"
    @search="search"
    @click-right-icon="search"
  >
    <template #left-icon />
    <template #right-icon>
      <img class="w-[10.6px]" src="~/assets/images/search.png">
    </template>
  </van-search>
</template>

<style lang="less" scoped>
.user-search {
  margin-bottom: 15px;
  padding: 0 16px;

  :deep(.van-field__body) {
    padding-right: 8px;
  }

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
