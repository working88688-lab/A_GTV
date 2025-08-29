<script lang="tsx">
export default defineComponent({
  setup() {
    // todo 添加吸顶的配置逻辑
    const _route = useRoute()
    const router = useRouter()
    const globalStore = useGlobalStore()
  
    const title = computed(() => {
      return globalStore.navbarTitle ? globalStore.navbarTitle : ((_route.meta.title as unknown as string) ?? '')
    })
    const { backgroundColor } = _route.meta.nav || {}

    const slots = {
      right: () => {
        if (_route.meta.nav) {
          const { to, icon, rightTitle } = _route.meta.nav

          return (
            <dx-link to={to}>{icon ? <nuxt-icon class='text-4xl' name={icon}></nuxt-icon> : rightTitle}</dx-link>
          )
        }
      }
    }
    return () => (
      <div class='nav-top-bar'>
        <van-nav-bar
          style={{ backgroundColor }}
          v-slots={slots}
          title={title.value}
          border={false}
          left-arrow
          onClickLeft={router.back}
        ></van-nav-bar>
      </div>
    )
  }
})
</script>
