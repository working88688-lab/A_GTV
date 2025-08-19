<script setup lang="ts">
import NovelItem from '~/components/pages/resource/novel-item.vue'
import CartoonItem from '~/components/pages/search/cartoon-item.vue'

const __ = useNuxtApp()

useNavbarTitle()

const route = useRoute()

const MAP = {
  novel: {
    config: {
      api: 'api/novel/find_list',
      params: {
        size: 18,
      },
    },
    key: () => route.query.id as string,
    className: 'dx-grid-1',
    component: NovelItem,
    tab_api:'api/novel/find_conf',
    props: {
      type: 'item',
    },
  },
  comic: {
    config: {
      api: 'api/comic/find_list',
      params: {
        size: 18,
      },
    },
    key: () => route.query.id as string,
    className: 'dx-grid-3',
    component: CartoonItem,
    tab_api: 'api/comic/find_conf',
    props: {
      size: 4.1,
    },
  },
}

const module = computed(() => {
  const type = route.query.type as keyof typeof MAP

  return MAP[type]
})

const params = ref({})
const list = useTemplateRef('list')
function on_tab_change(_params: any) {
  params.value = {
    ..._params,
  }
  list.value?.refresh_data(params.value)
}

const { key } = useKeepAlive({})
</script>

<template>
  <div :key="key" class="container">
    <dx-category-tabs v-if="key && module" :api="module.tab_api" @change="on_tab_change" />
    <div class="scroll-container mt-0.5">
      <dx-hoc-list
        v-if="key && module"
        ref="list"
        :key="module.key?.()"
        class="px-1"
        :use-watch="false"
        :class="module.className"
        :api="module.config.api"
        :params="{
          ...module.config.params,
          ...params,
        }"
        v-bind="module.props"
      >
        <template #item="{ item }">
          <component :is="module.component" :key="item.id" v-bind="module.props" :item="item" />
        </template>
      </dx-hoc-list>
    </div>
  </div>
</template>
