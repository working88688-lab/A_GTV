/**
 * 路由管理器
 */
import type { RouterConfig } from '@nuxt/schema'
import type { RouteRecordRaw } from 'vue-router'
import { createWebHashHistory } from 'vue-router'

export default <RouterConfig>{
  history: base => (import.meta.client ? createWebHashHistory(base) : null),
  routes: (_routes) => {
    const { pages } = useAppConfig()
    return routerHandler(pages as RouteRecordRaw[])
  },
}
