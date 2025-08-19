<script lang="tsx">
import type { PropType } from 'vue'
import type { NovelChapter } from '~/types'

export default defineComponent({
  props: {
    item: {
      type: Object as PropType<NovelChapter>,
      default: () => ({}),
    },
  },
  emits: ['pay'],
  setup(props, { emit }) {
    const __ = useNuxtApp()
    const route = useRoute()
    const router = useRouter()
    const refresh = useRefresh()
    const item = props.item
    const check_pay = () => {
      __.$Emitter.emit('pay', {
        api: NOVEL_BUY_CHAPTER,
        params: {
          id: route.query.id,
          chapter_id: item.id,
        },
        onPay: (e: any) => {
          emit('pay', item)
          refresh.set('novel-detail')

          const isDetail = route.name === 'novel-detail'
          const action = isDetail ? 'push' : 'replace'
          router[action](`/novel/reader?id=${route.query.id}&chapter_id=${item.id}&title=${item.name}`)
        },
        coins: item.coins,
        type: 'novel',
        title: '购买小说章节',
        _type: item.type,
      })
    }

    const render_content = () => {
      return (
        <>
          <span class="mr-1 flex-1 truncate text-base">{item.name}</span>
          {props.item.type === 0
            ? (
                <span class="rounded-sm border border-solid border-base3 text-white px-1 py-[3px]">免费</span>
              )
            : props.item.type === 2
              ? (
                  <span class="rounded-sm bg-[#e5b87c] text-[#911e04] px-1 py-[3px]">
                    {item.coins}
                    金币
                  </span>
                )
              : (
                  <span class="rounded-sm bg-primary text-white px-1 py-[3px]">VIP</span>
                )}
        </>
      )
    }

    return () =>
      props.item.is_pay === 0
        ? (
            <div class="flex items-center py-1 text-mini text-base13" onClick={check_pay}>
              {render_content()}
            </div>
          )
        : (
            <dx-link
              class="flex items-center py-1 text-mini text-base13"
              to={`/novel/reader?id=${route.query.id}&chapter_id=${item.id}&title=${item.name}`}
            >
              {render_content()}
            </dx-link>
          )
  },
})
</script>
