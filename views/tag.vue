<script lang="tsx">
import type { PageModuleConfig } from '~/types'

import VideoItem from '~/components/pages/creator/video-item.vue'
import RecommendItem from '~/components/pages/home/recommend-item.vue'
import PostTopicItem from '~/components/pages/post/post-topic-item.vue'
import ComicsItem from '~/components/pages/resource/comics-item.vue'
import GameItem from '~/components/pages/resource/game-item.vue'
import ScandalousListItem from '~/components/pages/scandalous/scandalous-list-item.vue'

interface PageModule {
  [key: string]: PageModuleConfig
}

export default defineComponent({
  name: 'Tag',
  setup() {
    useNavbarTitle()
    const __ = useNuxtApp()
    const route = useRoute()

    const filter_keys = ['_type', 'title', 'api', 'has_sort']
    const get_url_query = () => {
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

    const tab_state = ref()
    const common_tabs = [
      { sort: 'new', name: '最新' },
      { sort: 'hot', name: '最热' },
    ]
    const MAP = {
      game: {
        config: (_params = {}) => ({
          api: 'api/porngame/list',
          params: {
            size: 18,
            ..._params,
          },
          routeQueries: ['tag'],
        }),
        key: () => route.query.tag as string,

        className: 'dx-grid-2',
        component: GameItem,
      },
      scandalous: {
        config: () => ({
          api: 'api/contents/list_contents_tag',
          params: {},
          routeQueries: ['tag'],
        }),
        key: () => route.query.tag as string,

        props: {},
        className: 'dx-grid-1',
        component: ScandalousListItem,
      },
      images: {
        config: (_params = {}) => ({
          api: 'api/image/cat_list',
          params: {
            size: 18,
            ..._params,
          },
          routeQueries: ['tag'],
        }),
        key: () => route.query.tag as string,
        props: {
          page: 'images',
        },
        className: 'dx-grid-3',
        component: ComicsItem,
      },
      post: {
        config: (_params = {}) => ({
          api: 'api/contents/list_contents_tag',
          params: {
            size: 18,
            ..._params,
          },
          routeQueries: ['tag'],
        }),
        key: () => route.query.tag as string,

        props: {},
        className: 'dx-grid-1',
        component: ScandalousListItem,
      },
      post_topic: {
        config: (_params = {}) => ({
          api: route.query.api as string,
          params: {
            ...get_url_query(),
            ..._params,
          },
          pullup: route.query.more === 'yes',
        }),
        props: {},
        className: 'dx-grid-1',
        component: PostTopicItem,
      },
      video: {
        config: (_params = {}) => ({
          api: 'api/mv/listOfTag',
          params: {
            ...get_url_query(),
            ..._params,
          },
        }),
        props: {
          showTop: false,
        },
        className: 'dx-grid-1',
        component: VideoItem,
        sortKey: 'name',
      },
      tag: {
        config: (_params = {}) => ({
          api: 'api/MvList/style',
          params: {
            ...get_url_query(),
            ..._params,
          },
        }),
        props: {
          showTop: false,
        },
        className: 'dx-grid-1',
        component: VideoItem,
        sortKey: 'orderBy',
      },
      theme: {
        config: (_params = {}) => ({
          api: '/api/element/list_more',
          params: {
            ...get_url_query(),
            ..._params,
          },
        }),
        props: {
          showTop: false,
        },
        className: 'dx-grid-2',
        component: RecommendItem,
      },
      find: {
        config: (_params = {}) => ({
          api: route.query.api,
          params: {
            ...get_url_query(),
            ..._params,
          },
          adConfig: {
            key: 'list_ads',
          },
        }),
        component: VideoItem,
        className: 'dx-grid-2',
        props: {},
      },
      discover: {
        config: (_params = {}) => ({
          api: '/api/tabnew/listOfTag',
          params: {
            ...get_url_query(),
            ..._params,
          },
          adConfig: {
            key: 'list_ads',
          },
        }),
        component: VideoItem,
        className: 'dx-grid-2',
        props: {
          lines: true,
        },
      },
      home: {
        config: (_params = {}) => ({
          api: '/api/tabnew/list_tab_mv',
          params: {
            ...get_url_query(),
            ..._params,
          },
          adConfig: {
            key: 'list_ads',
          },
        }),
        component: VideoItem,
        className: 'dx-grid-2',
        props: {},
      },
      anime: {
        config: (_params = {}) => ({
          api: route.query.api,
          params: {
            ...get_url_query(),
            ..._params
          }
        }),
        component: VideoCard,
        className: 'dx-grid-2',
        props: {
          mvType: 3
        },
        rewrite_props(item: any) {
          return {
            cover_thumb_url: item.cover_full,
            rating: item.play_count,
            ...item
          }
        }
      },
    } as PageModule

    const { porn_sort_tab, picture_sort_tab, post_sort_tab, config } = useGlobalStore()
    const { mv_find_tab, mv_nag_tab, mv_original_tab: original_tag, cartoon_tab } = config
    const TABS = {
      game: porn_sort_tab,
      picture: picture_sort_tab,
      post: post_sort_tab,
      aw: post_sort_tab,
      tag: common_tabs,
      theme: common_tabs,
      find: mv_find_tab,
      home: mv_nag_tab,
      discover: mv_find_tab,
      anime: cartoon_tab,
      original_tag,
      images: common_tabs,
    }

    const module = computed(() => {
      const type = route.query._type as keyof typeof MAP

      return MAP[type]
    })

    const tabs = computed(() => {
      const type = route.query._type as keyof typeof TABS

      return route.query.has_sort === '0' ? null : TABS[type]
    })
    const { key } = useKeepAlive({
      active() {
        const _tabs = tabs.value

        if (_tabs) {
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
          class={['px-2.2', module.value.className]}
          is-gtv={true}
          v-slots={slots}
          {...module.value.config?.(_params)}
        >
        </dx-hoc-list>
      )
    }

    const render_tab_list = () => {
      return (
        <dx-tabs class="first-no-padding" gap="18px" shrink theme="line" v-model:active={tab_state.value}>
          {tabs.value && tabs.value.map((tab: any) => {
            return (
              <van-tab {...tab} title={tab.name}>
                {render_list({
                  [module.value.sortKey || 'sort']: tab.sort,
                })}
              </van-tab>
            )
          })}
        </dx-tabs>
      )
    }

    return () => (
      <div key={module.value?.key ? key.value + module.value.key() : key.value} class="container pb-1.5">
        {key.value && module.value ? (tabs.value ? render_tab_list() : render_list()) : null}
      </div>
    )
  },
})
</script>

<style scoped>
.container {
  --van-padding-xs: 16px;
}
</style>
