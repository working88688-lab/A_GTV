export function useAndroid() {
  const __ = useNuxtApp()

  const { u: user } = useUserStore()
  const globalStore = useGlobalStore()
  const { isAndroid } = useDevice()
  async function onTip() {
    const res = await __.$Alert({
      message: '请下载安卓APP使用下载功能！',
    })

    if (res === 'confirm') {
      if (isAndroid) {
        window.location.href = globalStore.config.versionMsg.apk
      }
      else {
        __.$Utils.onWinOpen(user.invited_url)
      }
    }
  }

  return {
    onTip,
  }
}
