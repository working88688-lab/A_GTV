const black_list = ['nude-publish', 'nude-store', 'nude-edit']
export default defineNuxtRouteMiddleware((to) => {
  const { u: user } = useUserStore()

  if (user.chat_auth === 0) {
    console.log('裸聊商家权限拦截')
    if (black_list.includes(to.name as string)) {
      console.log('无权限，去认证， 😈')
      return navigateTo('/dating/nude-certification')
    }
  }
  else {
    if ((to.name as string) === 'nude-certification') {
      return navigateTo('/dating/nude-store')
    }
    console.log('有权限，去商家管理')
  }
})
