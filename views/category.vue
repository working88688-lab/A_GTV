<script setup lang="ts">
import AnimeItem from '~/components/pages/resource/anime-item.vue'
import ComicsItem from '~/components/pages/resource/comics-item.vue'
import NovelItem from '~/components/pages/resource/novel-item.vue'
import CartoonItem from '~/components/pages/search/cartoon-item.vue'

const __ = useNuxtApp()

useNavbarTitle()

const route = useRoute()

const MAP = {
  novel: {
    config: {
      api: '/api/story/filter',
      params: {
        size: 18,
      },
    },
    key: () => route.query.id as string,
    className: 'dx-grid-3',
    component: NovelItem,
    tab_api: '/api/story/filter',
    props: {
      type: 'card',
    },
  },
  anime: {
    config: {
      api: '/api/cartoon/search_cate',
      params: {
        size: 18,
      },
    },
    key: () => route.query.id as string,
    className: 'dx-grid-2',
    component: AnimeItem,
    tab_api: '/api/cartoon/construct_cate',
    props: {
      size: 4.1,
    },
  },
  comic: {
    config: {
      api: '/api/manhua/filter',
      params: {
        size: 18,
      },
    },
    key: () => route.query.id as string,
    className: 'dx-grid-3',
    component: CartoonItem,
    tab_api: '/api/manhua/filter',
    props: {
      size: 4.1,
    },
  },
  images: {
    config: {
      api: '/api/image/filter',
      params: {
        size: 18,
      },
    },
    key: () => route.query.id as string,
    className: 'dx-grid-3',
    component: ComicsItem,
    tab_api: '/api/image/filter',
    props: {
      page: 'images',
    },
  },
}

const module = computed(() => {
  const type = route.query.type as keyof typeof MAP

  return MAP[type]
})
const activeTab = computed(() => {
  const value = route.query._type
  const key = route.query.key
  return { key: key || '', value: value || '' }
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
    <dx-category-tabs
      v-if="key && module"
      :active-tab="activeTab"
      :type="route.query.type"
      :api="module.tab_api"
      @change="on_tab_change"
    />
    <div class="scroll-container mt-0.5">
      <dx-hoc-list
        v-if="key && module"
        ref="list"
        :key="module.key?.()"
        is-gtv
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
          <component
            :is="module.component"
            :key="item.id"
            v-bind="module.props"
            :item="item"
          />
        </template>
      </dx-hoc-list>
    </div>
  </div>
</template>
