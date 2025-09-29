<script lang="tsx">
import type { PageModuleConfig } from '~/types'

import AudioItem from '~/components/pages/resource/audio-item.vue'
import GameItem from '~/components/pages/resource/game-item.vue'
import NovelItem from '~/components/pages/resource/novel-item.vue'
import SexyPhotoItem from '~/components/pages/resource/sexy-photo-item.vue'
import CartoonItem from '~/components/pages/search/cartoon-item.vue'
import AnimeItem from '~/components/pages/resource/anime-item.vue'

interface PageModule {
  [key: string]: PageModuleConfig
}

export default defineComponent({
  name: 'Series',
  setup() {
    const { pageTitle } = useNavbarTitle()
    const __ = useNuxtApp()
    const route = useRoute()

    const tab_state = ref()

    const filter_keys = ['_type', 'title', 'api', 'has_sort', 'has_follow', 'is_follow']
    function get_common_sort_route_query() {
      const query = route.query
      return Object.keys(query).reduce(
        (acc, cur) => {
          if (!filter_keys.includes(cur)) {
            acc[cur] = query[cur]
          }

          return acc
        },
        {} as unknown as Record<string, any>,
      )
    }
    const MAP = {
      game: {
        config: (_params = {}) => ({
          api: 'api/porngame/list',
          params: {
            size: 18,
            ...get_common_sort_route_query(),
            ..._params,
          },
        }),

        className: 'dx-grid-2',
        component: GameItem,
      },
      picture: {
        config: (_params = {}) => ({
          api: 'api/picture/list',
          params: {
            size: 18,
            ...get_common_sort_route_query(),
            ..._params,
          },
        }),
        className: 'dx-grid-2',
        component: SexyPhotoItem,
        follow_api: 'api/picture/follow_series',
      },
      novel: {
        config: (_params = {}) => ({
          api: '/api/story/cat_list',
          params: {
            size: 18,
            ...get_common_sort_route_query(),
            ..._params,
          },
        }),
        className: 'dx-grid-3',
        component: NovelItem,
        follow_api: '/api/story/cat_list',
        props: {
          type: 'card',
        },
      },
      audio: {
        config: (_params = {}) => ({
          api: '/api/audio/list',
          params: {
            size: 18,

            sort: tab_state,
            ...get_common_sort_route_query(),
            ..._params,
          },
        }),
        className: 'dx-grid-3',
        component: AudioItem,
        follow_api: 'api/audio/follow_series',
        props: {
          type: 'item',
        },
      },
      anime: {
        config: (_params = {}) => ({
          api: route.query.api,
          params: {
            size: 18,
            sort: tab_state,
            ...get_common_sort_route_query(),
            ..._params,
          },
        }),
        className: 'dx-grid-2',
        component: AnimeItem,
        props: {
          type: 'item',
        },
      },
      comic: {
        config: (_params = {}) => ({
          api: '/api/manhua/cat_list',
          isGtv: true,
          params: {
            size: 18,
            ...get_common_sort_route_query(),
            ..._params,
          },
        }),
        sortKey: 'order',
        has_sort: '1',
        className: 'dx-grid-3',
        component: CartoonItem,
      },
    } as unknown as PageModule

    const { porn_sort_tab, com_sort_tab, picture_sort_tab, cartoon_sort_tab } = useGlobalStore()
    console.log(cartoon_sort_tab, '-------cartoon_sort_tab')
    const TABS = {
      picture: picture_sort_tab,
      novel: com_sort_tab,
      audio: com_sort_tab,
      anime: cartoon_sort_tab,
      game: porn_sort_tab,
      comic: cartoon_sort_tab
      // comic: [
      //   {
      //     title: '最新',
      //     name: 'new'
      //   },
      //   {
      //     title: '最热',
      //     name: 'hot'
      //   }
      // ]
    }

    const module = computed(() => {
      const type = route.query._type as keyof typeof MAP

      return MAP[type]
    })

    const tabs = computed(() => {
      const { has_sort } = route.query
      const type = route.query._type as keyof typeof TABS
      console.log(has_sort, '-----', has_sort === '1')
      return has_sort === '1' ? TABS[type] : undefined
    })

    const { key } = useKeepAlive({
      reset() {
        tab_state.value = undefined
      },
      active() {
        const _tabs = tabs.value

        if (_tabs?.length) {
          tab_state.value = _tabs[0].name
        }
        else {
          tab_state.value = undefined
        }
      },
    })

    const render_list = (_params = {}) => {
      const slots = {
        item: ({ item }: any) => {
          return h(module.value.component, { key: item.id, item, ...(module.value?.props ?? {}) })
        },
      }
      return (
        <dx-hoc-list
          class={['px-1', module.value.className]}
          v-slots={slots}
          {...module.value.config?.(_params)}
          is-gtv={true}
        >
        </dx-hoc-list>
      )
    }

    const render_tab_list = () => {
      return (
        <dx-tabs class="first-no-padding" theme="line" gap="8px" shrink v-model:active={tab_state.value}>
          {tabs.value!.map((tab: any) => {
            return (
              <van-tab {...tab}>
                {render_list({
                  [module.value.sortKey || 'sort']: tab.name,
                })}
              </van-tab>
            )
          })}
        </dx-tabs>
      )
    }

    const btnIcon = {
      icon: ({ isLike }: { isLike: boolean }) => {
        return (
          <dx-button
            color={isLike ? 'var(--dx-gray-color)' : undefined}
            class="!w-[60px]"
            round={false}
            size="mini"
          >
            { isLike ? '已关注' : '+ 关注' }
          </dx-button>
        )
      },
      default: () => {
        return `\u200B`
      },
    }
    const navBarSlots = {
      right: () => {
        return (route.query.has_follow === '1' && !!module.value?.follow_api)
          ? (
              <dx-btn-like
                id={route.query.id}
                useToast={false}
                align="row"
                like={route.query.is_follow === '1'}
                api={module.value.follow_api}
                params={{ id: route.query.id }}
                cache={{ type: route.query._type }}
                v-slots={btnIcon}
              >

              </dx-btn-like>
            )
          : null
      },
    }

    return () => (
      <div key={module.value?.key ? key.value + module.value.key() : key.value} class="container">
        <dx-navbar title={pageTitle.value} v-slots={navBarSlots}>
        </dx-navbar>
        <div class="scroll-container">
          {(key.value && module.value) ? (tabs.value ? render_tab_list() : render_list()) : null}
        </div>
      </div>
    )
  },
})
</script>
<!--
<template>
  <div :key="key" class="container">
    <dx-navbar :title="pageTitle">
      <template #right>
        <dx-btn-like
          v-if="route.query.has_follow === '1' && module.follow_api"
          :id="route.query.id"
          :use-toast="false"
          align="row"
          :like="route.query.is_follow === '1'"
          :api="module.follow_api"
          :params="{ id: route.query.id }"
          :cache="{ type: route.query.type }"
        >
          <template #icon="{ isLike }">
            <dx-button
              :color="isLike ? 'var(--dx-gray-color)' : undefined"
              class="!w-[60px]"
              :round="false"
              size="mini"
            >
              {{ isLike ? '已关注' : '+ 关注' }}
            </dx-button>
          </template>
          <template #default>
            {{ '\u200B' }}
          </template>
        </dx-btn-like>
      </template>
    </dx-navbar>

    <div class="scroll-container">
      <dx-tabs
        v-if="tabs"
        :key="key"
        v-model:active="tab_state"
        class="text-normal"
        gap="8px"
        static
        shrink
      >
        <van-tab v-for="item in tabs" v-bind="item" />
      </dx-tabs>
      <dx-hoc-list v-if="key && module" :key="key" class="px-1" :class="module.className" v-bind="module.config()">
        <template #item="{ item }">
          <component :is="module.component" :key="item.id" v-bind="module.props" :item="item" />
        </template>
      </dx-hoc-list>
    </div>
  </div>
</template> -->

<style scoped></style>
