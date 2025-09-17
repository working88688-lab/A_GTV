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
          const { to, icon, rightTitle, iconText } = _route.meta.nav
          return (
            icon ? 
              <dx-link to={to} class='flex-center text-base8'>
                <nuxt-icon class='text-3xl' name={icon} filled={true}></nuxt-icon>
                {iconText}
              </dx-link> 
              : 
              <dx-link to={to}>{rightTitle}</dx-link>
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
