<script setup lang="ts">
import { SEARCH_HISTORY_KEY } from '@utils/constants/constans'

const emit = defineEmits<{
  search: [e: string]
}>()
const searchValue = ref()

const __ = useNuxtApp()
const searchHistory = ref<Array<string>>([])

function onSearch() {
  const _search_value = searchValue.value
  if (!_search_value) {
    return __.$Toast('请输入关键字')
  }
  emit('search', searchValue.value)

  if (!searchHistory.value.includes(_search_value)) {
    const search_list = [...searchHistory.value, _search_value]
    localStorage.setItem(SEARCH_HISTORY_KEY, search_list.toString())
    searchHistory.value = [...search_list]
  }
  // searchValue.value = ''
}

const router = useRouter()
function onClear() {
  router.back()
}
function set_value(_value?: string) {
  searchValue.value = _value
}
onBeforeMount(() => {
  const history = localStorage.getItem(SEARCH_HISTORY_KEY)
  if (history) {
    searchHistory.value = [...history.split(',')]
  }
})

defineExpose({
  set_value,
})
</script>

<template>
  <van-search
    v-model="searchValue"
    show-action
    autocomplete="off"
    clear-trigger="always"
    class="search-input"
    placeholder="视频/口味/用户"
    @clear="onClear"
  >
    <template #action>
      <div class="text-xl text-base8" @click="onSearch">
        搜索
      </div>
    </template>
  </van-search>
</template>

<style lang="postcss" scoped>
.search-input {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0 12px;
  background-color: transparent;
  :deep(.van-search__content) {
    background-color: var(--dx-base7-color);
    border-radius: 50px;
  }
  :deep(.van-search__action) {
    padding-right: 0;
  }

  span {
    color: #b3b3b3;
    font-size: 14px;
    display: flex;
    flex: 1;
  }
}
</style>
