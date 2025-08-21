<script lang="ts" setup>
import { SEARCH_HISTORY_KEY } from '@utils/constants/constans'

const __ = useNuxtApp()

const searchHistory = ref<Array<string>>([])
const route = useRoute()
const router = useRouter()
const search_ref = ref()
const main_tab = ref(0)
const render_sidebar = ref(false)

function onSearch(new_value: string) {
  console.log('new_value: ', new_value)
  router.push(`/search/result?keyword=${new_value}&_index=${route.query._index || 0}`)

  nextTick(() => {
    if (!searchHistory.value.includes(new_value)) {
      searchHistory.value = [...searchHistory.value, new_value]
    }
    search_ref.value?.set_value()

    localStorage.setItem(SEARCH_HISTORY_KEY, searchHistory.value.toString())
  })
}

function onBack() {
  __.$Back()
  nextTick(() => {
    main_tab.value = 0
  })
}

function onHistorySearch(val: string) {
  onSearch(val)
}

function onClearHistory() {
  searchHistory.value = []
  localStorage.setItem(SEARCH_HISTORY_KEY, '')
}

watchEffect(() => {
  if (main_tab.value) {
    render_sidebar.value = true
  }
})

onActivated(() => {
  const history = localStorage.getItem(SEARCH_HISTORY_KEY)
  if (history) {
    searchHistory.value = [...history.split(',')]
  }
  const _type = route.query._type

  if (_type) {
    main_tab.value = Number(_type)
  }
})
</script>

<template>
  <div class="dx dx-flex dx-flex-col container">
    <dx-navbar>
      <template #title>
        <app-search ref="search_ref" @click-left="onBack" @search="onSearch" />
      </template>
    </dx-navbar>
    <div class="scroll-container">
      <search-list
        :list="searchHistory"
        @search="onHistorySearch"
        @clear="onClearHistory"
      />
    </div>
  </div>
</template>

<style lang="postcss" scoped>
:deep(.van-nav-bar__content) {
  padding: 0 14px 0 9px;
}

:deep(.van-nav-bar__title) {
  max-width: 100%;
  flex: 1;
  font-weight: normal;
}
:deep(.van-nav-bar__left) {
  --van-nav-bar-arrow-size: 22px;
  position: static;
  padding: 0;

  .van-icon {
    color: rgba(255, 255, 255, 0.8);
  }
}
</style>
