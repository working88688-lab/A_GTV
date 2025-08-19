export default defineNuxtRouteMiddleware(async (to, from) => {
  const historyStore = useHistoryStore()
  if (to.meta?.keepalive) {
    historyStore.addKeepaLive(to.name)
  }
})
