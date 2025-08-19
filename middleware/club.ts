const black_list = ['create-club']
export default defineNuxtRouteMiddleware((to) => {
  const { u: user } = useUserStore()

  if (user.creator !== 4) {
    console.log('没有粉丝团创建权限')
    if (black_list.includes(to.name as string)) {
      console.log('无权限，去认证， 😈')
      const __ = useNuxtApp()
      __.$Toast('只有认证创作者才可以创建粉丝团')
      return abortNavigation()
    }
  }
})
