<script  lang="tsx">
import { useEventListener, useThrottleFn } from '@vueuse/core'

export default defineComponent({
  props: {
    scrollTitle: {
      type: Boolean,
      default: false,
    },
    loading: {
      type: Boolean,
      default: false,
    },
    scrollOpacity: {
      type: Boolean,
      default: true
    }
  },
  setup(props, { slots }) {
    const list_ref = useTemplateRef<HTMLElement>('scrollRef')

    const scrollTop = ref(0)

    const { pageTitle } = useNavbarTitle()
    if (props.scrollTitle) {
      onMounted(() => {
        useEventListener(
          list_ref,
          'scroll',
          useThrottleFn(
            (e) => {
              scrollTop.value = e.target.scrollTop
            },
            100,
            true,
            true,
          ),
          {
            passive: true,
          },
        )
      })
    }

    const MAX_DISTANCE = 100

    const opacity_percent = computed(() => {
      return Math.min(1, scrollTop.value / MAX_DISTANCE)
    })
    const nav_style = computed(() => {
      const opacity = props.scrollOpacity ? opacity_percent.value : 1
      return {
        'backgroundColor': `rgba(7,2,2, ${opacity})`,
        '--van-nav-bar-title-text-color': `rgba(255,255,255, ${opacity})`,
      }
    })

    const renderSpin = () => {
      return (<dx-spin size="0.6rem" class="my-2 text-center"></dx-spin>)
    }

    const renderContent = () => {
      return (
        <>
          <dx-navbar fixed={props.scrollTitle} style={nav_style.value} title={pageTitle.value}></dx-navbar>
          <div class="flex-1 overflow-hidden" ref="scrollRef">
            {slots.default?.({ scrollTop: scrollTop.value })}
          </div>
          {slots.footer?.()}
        </>
      )
    }
    return () => (
      <div class="container">
        {props.loading ? renderSpin() : renderContent()}
      </div>
    )
  },
})
</script>
